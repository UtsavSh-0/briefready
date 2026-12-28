#!/bin/sh
# Runs the rule tests with only kotlinc (no downloads). Gradle: gradle :shared:jvmTest
set -e
d=$(mktemp -d)
for f in shared/src/commonMain/kotlin/*.kt; do
  sed 's/@Serializable //g; /^import kotlinx\.serialization/d' "$f" > "$d/$(basename "$f")"
done
sed 's/@Test //; /^import kotlin\.test/d' shared/src/commonTest/kotlin/LogicTest.kt > "$d/LogicTest.kt"
{
  echo 'fun assertTrue(b: Boolean) = check(b); fun assertFalse(b: Boolean) = check(!b)'
  echo 'fun <T> assertEquals(a: T, b: T) = check(a == b) { "expected $a, got $b" }'
  echo 'fun main() { val t = LogicTest()'
  grep -o '@Test fun [a-zA-Z]*' shared/src/commonTest/kotlin/LogicTest.kt | awk '{print "t."$3"(); println(\"PASS "$3"\")"}'
  echo '}'
} > "$d/Run.kt"
kotlinc -nowarn "$d"/*.kt -include-runtime -d "$d/t.jar"
java -jar "$d/t.jar"
rm -rf "$d"
