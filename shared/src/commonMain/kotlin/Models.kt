import kotlinx.serialization.Serializable

@Serializable enum class Category(val title: String) {
    DELIVERABLE("Deliverables"), FEATURE("Features"), CONSTRAINT("Constraints"), DATE("Dates"),
    RESPONSIBILITY("Responsibilities"), CONTENT("Content"), DONE("Definition of done")
}
@Serializable enum class Decision(
    val category: Category,
    val missingText: String,
    val fallbackQuestion: String,
    val requiredForCoverage: Boolean = true,
) {
    PAGES(Category.DELIVERABLE, "Number of pages", "How many pages are required?"),
    FEATURES(Category.FEATURE, "Required features and functionality", "Which features and functionality are required?"),
    STYLE(Category.FEATURE, "Visual style", "What do you mean by modern?", requiredForCoverage = false),
    DEADLINE(Category.DATE, "Deadline", "What is the target deadline?"),
    CONTENT(Category.CONTENT, "Content and assets", "Who will provide the text, images, and other content?"),
    DEFINITION_OF_DONE(Category.DONE, "Acceptance criteria", "What must be true for the work to be considered complete?"),
    RESPONSIBILITIES(Category.RESPONSIBILITY, "Responsibilities", "Who is responsible for each part of the work?"),
    BUDGET(Category.CONSTRAINT, "Budget", "What is the available budget?");

    companion object {
        fun forCategory(category: Category) = entries.first { it.category == category }
    }
}
@Serializable enum class Status { CONFIRMED, UNCLEAR, MISSING }
@Serializable data class Item(
    val id: String = "", val category: Category, val text: String, val status: Status,
    val quote: String = "", val byUser: Boolean = false,
    val decision: Decision = Decision.forCategory(category),
)
@Serializable data class DecisionQuestion(val decision: Decision, val text: String)
@Serializable data class Review(
    val isProject: Boolean,
    val items: List<Item> = emptyList(),
    val questions: List<DecisionQuestion> = emptyList(),
)
@Serializable data class AnalyseRequest(val request: String)
@Serializable data class ApiError(val error: String)
const val MAX_INPUT = 5000
