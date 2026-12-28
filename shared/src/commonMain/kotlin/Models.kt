import kotlinx.serialization.Serializable

@Serializable enum class Category(val title: String) {
    DELIVERABLE("Deliverables"), FEATURE("Features"), CONSTRAINT("Constraints"), DATE("Dates"),
    RESPONSIBILITY("Responsibilities"), CONTENT("Content"), DONE("Definition of done")
}
@Serializable enum class Status { CONFIRMED, UNCLEAR, MISSING }
@Serializable data class Item(
    val id: String = "", val category: Category, val text: String, val status: Status,
    val quote: String = "", val byUser: Boolean = false,
)
@Serializable data class Review(val isProject: Boolean, val items: List<Item> = emptyList(), val questions: List<String> = emptyList())
@Serializable data class AnalyseRequest(val request: String)
@Serializable data class ApiError(val error: String)
const val MAX_INPUT = 5000
