import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.http.content.*
import io.ktor.server.netty.*
import io.ktor.server.request.*
import io.ktor.server.response.*
import io.ktor.server.routing.*
import java.io.IOException
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

private suspend inline fun <reified T> ApplicationCall.json(value: T, status: Int = 200) =
    respondText(Json.encodeToString(value), ContentType.Application.Json, HttpStatusCode.fromValue(status))

fun main() {
    val key = System.getenv("GEMINI_API_KEY").orEmpty()
    val model = System.getenv("GEMINI_MODEL").orEmpty()
    val gemini = if (key.isBlank() || model.isBlank()) null else Gemini(key, model)
    val limiter = RateLimiter()
    embeddedServer(Netty, port = System.getenv("PORT")?.toIntOrNull() ?: 8080) {
        routing {
            post("/api/analyse") {
                try {
                    val length = call.request.contentLength() ?: throw Failure(411, "Request size is missing.")
                    if (length > 40_000) throw Failure(413, "Keep the request under $MAX_INPUT characters.")
                    val text = try {
                        Json.decodeFromString<AnalyseRequest>(call.receiveText()).request.trim()
                    } catch (e: IllegalArgumentException) { throw Failure(400, "The request could not be read.") }
                    if (text.isEmpty()) throw Failure(400, "Paste a project request first.")
                    if (text.length > MAX_INPUT) throw Failure(413, "Keep the request under $MAX_INPUT characters.")
                    // Last X-Forwarded-For entry is the one added by the hosting proxy.
                    val ip = call.request.headers["X-Forwarded-For"]?.substringAfterLast(',')?.trim()
                        ?: call.request.local.remoteAddress
                    if (!synchronized(limiter) { limiter.allow(ip) }) throw Failure(429, "Too many requests. Wait a minute and try again.")
                    val ai = gemini ?: throw Failure(503, "The server has no GEMINI_API_KEY or GEMINI_MODEL set.")
                    val review = verify(text) { ai.review(text) }
                    if (!review.isProject) throw Failure(422, "This does not look like a project request. Describe the work the client wants.")
                    call.json(review)
                } catch (e: Failure) {
                    call.json(ApiError(e.message!!), e.status)
                } catch (e: IOException) {
                    val slow = e::class.simpleName.orEmpty().contains("Timeout")
                    call.json(ApiError(if (slow) "The AI took too long. Try again." else "Could not reach the AI service. Try again."), if (slow) 504 else 502)
                }
            }
            staticResources("/", "static")
        }
    }.start(wait = true)
}
