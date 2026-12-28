plugins { kotlin("multiplatform"); kotlin("plugin.serialization") }
kotlin {
    js {
        browser { commonWebpackConfig { outputFileName = "app.js" } }
        binaries.executable()
    }
    sourceSets {
        jsMain.dependencies {
            implementation(project(":shared"))
            implementation("org.jetbrains.kotlinx:kotlinx-html-js:0.12.0")
        }
    }
}
