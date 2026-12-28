const val TBC = "To be confirmed"
private val marks = "\"“”„«»‘’‚`´"
private val vague = Regex("\\b(modern|simple|quickly|quick|asap|soon|nice|clean|easy|fast|professional|user[- ]friendly|as soon as possible)\\b")
private val deadlineVague = Regex("\\b(quickly|quick|asap|soon|as soon as possible)\\b", RegexOption.IGNORE_CASE)
private val standaloneDeadlineVague = Regex("^(quickly|quick|asap|soon|as soon as possible)[.!?]*$")
private val modern = Regex("\\bmodern\\b", RegexOption.IGNORE_CASE)
private val pageCount = Regex("\\b(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\\s*[- ]?\\s*pages?\\b")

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
            modern.containsMatchIn(normalise(quote)) -> Decision.STYLE
            standaloneDeadlineVague.matches(normalise(quote)) -> Decision.DEADLINE
            else -> item.decision
        }
        val status = when {
            !quoteExists(quote, request) -> Status.MISSING
            item.status == Status.UNCLEAR || vague.containsMatchIn(normalise(quote)) -> Status.UNCLEAR
            item.status == Status.MISSING -> Status.MISSING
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
    val complete = cleaned.toMutableList()
    val hasPageCount = complete.any {
        it.decision == Decision.PAGES &&
            it.status == Status.CONFIRMED &&
            pageCount.containsMatchIn(normalise(it.quote))
    }
    if (!hasPageCount) {
        val existingMissingPages = complete.indexOfFirst {
            it.decision == Decision.PAGES && it.status == Status.MISSING
        }
        if (existingMissingPages >= 0) {
            complete[existingMissingPages] = complete[existingMissingPages].copy(text = Decision.PAGES.missingText)
        } else {
            complete.add(
                Item(
                    category = Decision.PAGES.category,
                    text = Decision.PAGES.missingText,
                    status = Status.MISSING,
                    decision = Decision.PAGES,
                )
            )
        }
    }
    val modernPhrase = modern.find(request)?.value
    if (modernPhrase != null && complete.none {
            it.decision == Decision.STYLE && modern.containsMatchIn(normalise(it.quote))
        }) {
        complete.add(
            Item(
                category = Decision.STYLE.category,
                text = modernPhrase,
                status = Status.UNCLEAR,
                quote = modernPhrase,
                decision = Decision.STYLE,
            )
        )
    }
    val deadlinePhrase = deadlineVague.find(request)?.value
    if (deadlinePhrase != null && complete.none {
            it.decision == Decision.DEADLINE && quoteExists(deadlinePhrase, it.quote)
        }) {
        complete.add(
            Item(
                category = Decision.DEADLINE.category,
                text = deadlinePhrase,
                status = Status.UNCLEAR,
                quote = deadlinePhrase,
                decision = Decision.DEADLINE,
            )
        )
    }
    val covered = complete.mapTo(mutableSetOf()) { it.decision }
    val required = Decision.entries.filter { it.requiredForCoverage }
    complete += required.filterNot { it in covered }.map { decision ->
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
                modern.containsMatchIn(normalise(it.text)) -> Decision.STYLE == decision
                deadlineVague.containsMatchIn(normalise(it.text)) -> Decision.DEADLINE == decision
                else -> it.decision == decision
            }
        }?.text?.trim()
        DecisionQuestion(decision, question ?: decision.fallbackQuestion)
    }.take(7)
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
