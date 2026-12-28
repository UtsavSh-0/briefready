/** Sliding one-minute window per client, plus a cap for everyone together. In memory. */
class RateLimiter(private val perClient: Int = 5, private val total: Int = 30, private val now: () -> Long = monotonicMillis()) {
    private val hits = HashMap<String, MutableList<Long>>()
    fun allow(client: String): Boolean {
        val t = now()
        hits.values.forEach { list -> list.removeAll { t - it >= 60_000 } }
        hits.values.removeAll { it.isEmpty() }
        if ((hits[client]?.size ?: 0) >= perClient || hits.values.sumOf { it.size } >= total) return false
        hits.getOrPut(client) { mutableListOf() }.add(t)
        return true
    }
}

private fun monotonicMillis(): () -> Long {
    val start = kotlin.time.TimeSource.Monotonic.markNow()
    return { start.elapsedNow().inWholeMilliseconds }
}
