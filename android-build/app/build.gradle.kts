plugins {
    id("com.android.application") version "8.10.1"
    id("org.jetbrains.kotlin.android") version "2.1.21"
}
android {
    namespace = "com.synthia.synthianator"
    compileSdk = 36
    defaultConfig {
        applicationId = "com.synthia.synthianator"
        minSdk = 26
        targetSdk = 36
        versionCode = 1
        versionName = "2026.12.19"
    }
    sourceSets {
        getByName("main").java.srcDir("../../releases/2026-12-19/android/core")
        getByName("test").java.srcDir("../../releases/2026-12-19/android/test")
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}
dependencies { testImplementation("junit:junit:4.13.2") }
