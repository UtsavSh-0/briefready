plugins { kotlin("jvm"); kotlin("plugin.serialization"); application }
kotlin { jvmToolchain(21) }
application { mainClass.set("MainKt") }
dependencies {
    implementation(project(":shared"))
    implementation("io.ktor:ktor-server-netty:3.2.3")
    implementation("io.ktor:ktor-client-cio:3.2.3")
    implementation("ch.qos.logback:logback-classic:1.5.18")
}

tasks.processResources {
    from(project(":web").layout.buildDirectory.dir("dist/js/productionExecutable")) { into("static") }
    dependsOn(":web:jsBrowserDistribution")
}
