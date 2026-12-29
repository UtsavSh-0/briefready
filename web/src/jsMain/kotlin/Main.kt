import kotlinx.browser.document
import kotlinx.browser.localStorage
import kotlinx.browser.window
import kotlinx.html.*
import kotlinx.html.dom.append as render
import kotlinx.html.js.*
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import org.w3c.dom.*

private val items = mutableListOf<Item>()
private val questions = mutableListOf<String>()
private var nextId = 0
private var briefEdited = false
private var edited = false

private fun el(id: String) = document.getElementById(id) as HTMLElement
private val input get() = el("input") as HTMLTextAreaElement
private val brief get() = el("brief") as HTMLTextAreaElement
private fun say(text: String) { el("message").textContent = text }

private fun send(body: String): dynamic =
    js("fetch('/api/analyse',{method:'POST',headers:{'Content-Type':'application/json'},body:body,signal:AbortSignal.timeout(100000)})")
private fun write(text: String): dynamic = js("navigator.clipboard.writeText(text)")

private fun copy(text: String) {
    write(text).then({ say("Copied.") }, { say("Copy failed. Select the text and copy it yourself.") })
}

private fun outputs() {
    edited = true
    el("stale").hidden = !briefEdited
    if (!briefEdited) brief.value = buildBrief(items)
    el("checklist").apply {
        innerHTML = ""
        render {
            checklist(items).forEach { line ->
                div { label { if (line != TBC) input(InputType.checkBox) {}; +" $line" } }
            }
        }
    }
}

private fun change(id: String, edit: (Item) -> Item) {
    val i = items.indexOfFirst { it.id == id }
    if (i >= 0) items[i] = edit(items[i])
}

private fun reconcilePlaceholders(category: Category? = null) {
    val reconciled = reconcileMissingPlaceholders(items)
    val withPlaceholder = if (category == null) reconciled else ensureMissingPlaceholder(reconciled, category)
    items.clear()
    items.addAll(withPlaceholder.mapIndexed { n, item ->
        item.copy(id = if (item.id.isBlank()) "u${++nextId}" else item.id)
    })
}

private fun drawItems() {
    el("summary").textContent = itemSummary(items)
    el("items").apply {
        innerHTML = ""
        render {
            Category.entries.forEach { c ->
                h3 { +c.title }
                items.filter { it.category == c }.forEach { item ->
                    div("item") {
                        input(InputType.text) {
                            value = item.text
                            attributes["aria-label"] = "Item text"
                            onChangeFunction = { e ->
                                val v = (e.target as HTMLInputElement).value
                                change(item.id) {
                                    if (hasMeaningfulText(v) && v.trim() != it.decision.missingText) {
                                        it.copy(text = v, status = Status.CONFIRMED, byUser = true)
                                    } else {
                                        it.copy(text = "", status = Status.MISSING, byUser = true)
                                    }
                                }
                                reconcilePlaceholders(item.category)
                                drawItems(); outputs()
                            }
                        }
                        div("row") {
                            select {
                                attributes["aria-label"] = "Status"
                                Status.entries.forEach { s ->
                                    option {
                                        value = s.name; selected = s == item.status
                                        +s.name.lowercase().replaceFirstChar { it.uppercase() }
                                    }
                                }
                                onChangeFunction = { e ->
                                    val s = Status.valueOf((e.target as HTMLSelectElement).value)
                                    change(item.id) { it.copy(status = s, byUser = true) }
                                    reconcilePlaceholders(item.category)
                                    drawItems(); outputs()
                                }
                            }
                            if (item.byUser) strong { +"Confirmed by you" }
                            if (item.quote.isNotEmpty()) q { +item.quote }
                            button {
                                +"Delete"
                                onClickFunction = {
                                    items.removeAll { it.id == item.id }
                                    reconcilePlaceholders(item.category)
                                    drawItems(); outputs()
                                }
                            }
                        }
                    }
                }
                button {
                    +"Add to ${c.title.lowercase()}"
                    onClickFunction = {
                        val decision = Decision.forCategory(c)
                        items.add(Item("u${++nextId}", c, decision.missingText, Status.MISSING, byUser = true, decision = decision))
                        reconcilePlaceholders(c)
                        drawItems(); outputs()
                    }
                }
            }
        }
    }
}

private fun drawQuestions() {
    (el("addQuestion") as HTMLButtonElement).disabled = questions.size >= 7
    el("questions").apply {
        innerHTML = ""
        render {
            questions.forEachIndexed { i, question ->
                div("item") {
                    input(InputType.text) {
                        value = question
                        attributes["aria-label"] = "Question ${i + 1}"
                        onChangeFunction = { e -> questions[i] = (e.target as HTMLInputElement).value; edited = true }
                    }
                    button { +"Delete"; onClickFunction = { questions.removeAt(i); edited = true; drawQuestions() } }
                }
            }
        }
    }
}

private fun analyse() {
    val text = input.value.trim()
    if (text.isEmpty()) return say("Paste a project request first.")
    if (text.length > MAX_INPUT) return say("Keep the request under $MAX_INPUT characters. It is ${text.length} now.")
    if (edited && !window.confirm("Analysing again replaces your edits. Continue?")) return
    val button = el("analyse") as HTMLButtonElement
    button.disabled = true
    say("Analysing. This can take a minute.")
    fun fail(message: String) { button.disabled = false; say(message) }
    send(Json.encodeToString(AnalyseRequest(text))).then({ response: dynamic ->
        response.text().then({ body: String ->
            try {
                if (response.ok == true) {
                    val review = Json.decodeFromString<Review>(body)
                    items.clear(); items.addAll(review.items)
                    questions.clear(); questions.addAll(review.questions.map { it.text })
                    briefEdited = false
                    el("original").textContent = text
                    el("result").hidden = false
                    drawItems(); drawQuestions(); outputs()
                    edited = false
                    fail("Done. Check each item before you send anything.")
                } else fail(Json.decodeFromString<ApiError>(body).error)
            } catch (e: Exception) { fail("The server sent an unreadable reply. Try again.") }
        }, { _: dynamic -> fail("The reply was cut off. Try again.") })
    }, { error: dynamic ->
        fail(if (error.name == "TimeoutError") "This took too long. Try again." else "Could not reach the server. Check your connection.")
    })
}

fun main() {
    // Keeps the draft if the page is reloaded; storage can be blocked.
    try { input.value = localStorage.getItem("draft") ?: "" } catch (e: Throwable) {}
    fun count() { el("count").textContent = "${input.value.length} / $MAX_INPUT" }
    count()
    input.oninput = { count(); try { localStorage.setItem("draft", input.value) } catch (e: Throwable) {} }
    el("analyse").onclick = { analyse() }
    brief.oninput = { briefEdited = true; edited = true; null }
    el("rebuild").onclick = { briefEdited = false; outputs() }
    el("addQuestion").onclick = { questions.add(""); edited = true; drawQuestions() }
    el("copyBrief").onclick = { copy(brief.value) }
    el("copyQuestions").onclick = {
        copy(questions.filter { it.isNotBlank() }.mapIndexed { i, q -> "${i + 1}. $q" }.joinToString("\n"))
    }
}
