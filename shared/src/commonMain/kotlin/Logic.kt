const val TBC = "To be confirmed"
private val marks = "\"“”„«»‘’‚`´"
private val vague = Regex("\\b(modern|simple|quickly|quick|asap|soon|nice|clean|easy|fast|professional|user[- ]friendly|as soon as possible)\\b")

fun normalise(s: String) = s.lowercase().map { if (it in marks) '\'' else it }.joinToString("")
    .replace(Regex("\\s+"), " ").trim()

private fun bare(quote: String) = quote.trim().trim { it in marks || it == '\'' || it.isWhitespace() }

/** True if the quote appears in the request as whole words. */
fun quoteExists(quote: String, request: String): Boolean {
    val q = normalise(bare(quote)); val r = normalise(request)
    if (q.isEmpty()) return false
    var i = r.indexOf(q)
    while (i >= 0) {
        val startOk = i == 0 || !(r[i - 1].isLetterOrDigit() && q.first().isLetterOrDigit())
        val end = i + q.length
        val endOk = end == r.length || !(r[end].isLetterOrDigit() && q.last().isLetterOrDigit())
        if (startOk && endOk) return true
        i = r.indexOf(q, i + 1)
    }
    return false
}

fun clean(request: String, review: Review) = review.copy(
    items = review.items.mapIndexed { n, it ->
        val item = it.copy(id = "i${n + 1}", byUser = false)
        val quote = bare(item.quote)
        when {
            item.status == Status.MISSING || !quoteExists(quote, request) -> item.copy(status = Status.MISSING, quote = "")
            item.status == Status.UNCLEAR || vague.containsMatchIn(normalise(quote)) -> item.copy(status = Status.UNCLEAR, quote = quote)
            else -> item.copy(text = quote, quote = quote) // confirmed text can add nothing
        }
    },
    questions = review.questions.filter { it.isNotBlank() }.take(7),
)

/** Asks once more if any quote fails, then downgrades whatever still fails. */
inline fun verify(request: String, ask: () -> Review): Review {
    var review = ask()
    if (review.isProject && review.items.any { it.status != Status.MISSING && !quoteExists(it.quote, request) }) review = ask()
    return if (review.isProject) clean(request, review) else Review(false)
}

fun buildBrief(items: List<Item>) = "Project brief\n\n" + Category.entries.joinToString("\n\n") { c ->
    val all = items.filter { it.category == c && it.text.isNotBlank() }
    val lines = all.filter { it.status == Status.CONFIRMED }
        .map { "- ${it.text}" + if (it.byUser) " (Confirmed by you)" else "" }
    val open = all.isEmpty() || all.any { it.status != Status.CONFIRMED }
    c.title + "\n" + (lines + if (open) listOf("- $TBC") else emptyList()).joinToString("\n")
}

fun checklist(items: List<Item>): List<String> {
    val all = items.filter { it.category == Category.DELIVERABLE && it.text.isNotBlank() }
    val done = all.filter { it.status == Status.CONFIRMED }.map { it.text }
    return if (all.isEmpty() || done.size < all.size) done + TBC else done
}
