plugins { kotlin("multiplatform"); kotlin("plugin.serialization") }
kotlin {
    jvm()
    js { browser { testTask { enabled = false } } }
    sourceSets {
        commonMain.dependencies { api("org.jetbrains.kotlinx:kotlinx-serialization-json:1.9.0") }
        commonTest.dependencies { implementation(kotlin("test")) }
    }
}
