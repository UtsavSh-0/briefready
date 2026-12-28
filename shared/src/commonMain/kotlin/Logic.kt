const val TBC = "To be confirmed"
private val marks = "\"“”„«»‘’‚`´"
private val vague = Regex("\\b(modern|simple|quickly|quick|asap|soon|nice|clean|easy|fast|professional|user[- ]friendly|as soon as possible)\\b")
private val deadlineVague = Regex("\\b(quickly|quick|asap|soon|as soon as possible)\\b")
private val standaloneDeadlineVague = Regex("^(quickly|quick|asap|soon|as soon as possible)[.!?]*$")
private val modern = Regex("\\bmodern\\b")
private val standaloneModern = Regex("^modern[.!?]*$")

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

fun clean(request: String, review: Review): Review {
    val cleaned = review.items.map { item ->
        val quote = bare(item.quote)
        val decision = when {
            standaloneDeadlineVague.matches(normalise(quote)) -> Decision.DEADLINE
            standaloneModern.matches(normalise(quote)) -> Decision.FEATURES
            else -> item.decision
        }
        val status = when {
            item.status == Status.MISSING || !quoteExists(quote, request) -> Status.MISSING
            item.status == Status.UNCLEAR || vague.containsMatchIn(normalise(quote)) -> Status.UNCLEAR
            else -> Status.CONFIRMED
        }
        val text = when (status) {
            Status.CONFIRMED -> quote
            Status.UNCLEAR -> item.text.ifBlank { quote }
            Status.MISSING -> item.text.ifBlank { decision.missingText }
        }
        item.copy(
            id = "",
            category = decision.category,
            text = text,
            status = status,
            quote = if (status == Status.MISSING) "" else quote,
            byUser = false,
            decision = decision,
        )
    }
    val covered = cleaned.mapTo(mutableSetOf()) { it.decision }
    val complete = cleaned + Decision.entries.filterNot { it in covered }.map { decision ->
        Item(
            category = decision.category,
            text = decision.missingText,
            status = Status.MISSING,
            decision = decision,
        )
    }
    val items = complete.mapIndexed { n, item -> item.copy(id = "i${n + 1}") }
    val questions = Decision.entries.mapNotNull { decision ->
        if (items.none { it.decision == decision && it.status != Status.CONFIRMED }) return@mapNotNull null
        val question = review.questions.firstOrNull {
            it.text.isNotBlank() && when {
                modern.containsMatchIn(normalise(it.text)) -> Decision.FEATURES == decision
                deadlineVague.containsMatchIn(normalise(it.text)) -> Decision.DEADLINE == decision
                else -> it.decision == decision
            }
        }?.text?.trim()
        val fallback = if (decision == Decision.FEATURES && modern.containsMatchIn(normalise(request))) {
            "What do you mean by modern, and which features should the website include?"
        } else {
            decision.fallbackQuestion
        }
        DecisionQuestion(decision, question ?: fallback)
    }
    return review.copy(items = items, questions = questions)
}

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

fun itemSummary(items: List<Item>) =
    "${items.count { it.status == Status.CONFIRMED }} confirmed, " +
        "${items.count { it.status == Status.UNCLEAR }} unclear, " +
        "${items.count { it.status == Status.MISSING }} missing"

fun checklist(items: List<Item>): List<String> {
    val all = items.filter { it.category == Category.DELIVERABLE && it.text.isNotBlank() }
    val done = all.filter { it.status == Status.CONFIRMED }.map { it.text }
    return if (all.isEmpty() || done.size < all.size) done + TBC else done
}
