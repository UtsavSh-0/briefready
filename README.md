# BriefReady
Turns one client request into an editable project brief without guessing missing details.

## Architecture
- `shared`: data classes, quote checking, brief and checklist building, rate limiter, tests.
- `server`: Ktor. `POST /api/analyse` calls Gemini (Interactions API, structured JSON, `store=false`) and serves the frontend.
- `web`: Kotlin/JS, kotlinx.html, plain HTML/CSS.

The AI extracts items and decision-tagged questions. Code checks every quote (one retry, then MISSING),
ensures page count, features, deadline, content, definition of done, responsibilities and budget are covered,
keeps vague style separate from features, orders questions for unsettled decisions and builds the brief.
Limits of this: a real quote can still be misread or filed in the wrong category, and contradictions
depend on the model. Review the items before sending anything.

## Setup
Needs JDK 21 and Gradle 8.14 (no wrapper is included), or just Docker.

    cp .env.example .env      # add your key
    set -a; . ./.env; set +a
    gradle :shared:jvmTest :server:run      # http://localhost:8080

Docker: `docker build -t briefready . && docker run -p 8080:8080 --env-file .env briefready`

`./test-core.sh` runs the rule tests with only `kotlinc`. `./smoke.sh URL` tries five sample inputs against the real AI.

## Deploy (Render, or any Docker host)
1. Push this folder to a GitHub repository.
2. Render: New, Web Service, connect the repository, runtime Docker.
3. Add environment variables `GEMINI_API_KEY` and `GEMINI_MODEL`.
4. Deploy and share the public link.

Render reads these values from the service's Environment settings; `.env` and `.env.example`
are not loaded automatically there. On Gemini errors, the server logs the model, endpoint,
API key length (never the key), full request body, and Google's response body. The request body
can contain client text, so treat server logs as sensitive.

Run one instance: rate limits (5 per minute per visitor, 30 in total) are held in memory.
There is no login, so anyone with the link uses your Gemini quota.

## Libraries and tools
Kotlin 2.2.20, Ktor 3.2.3, kotlinx.serialization 1.9.0, kotlinx.html 0.12.0, Logback 1.5.18, Gradle.
AI: Google Gemini (runtime extraction); Anthropic's Claude (wrote the code).

## Verification status
Tests for the shared rules passed with kotlinc 2.2.20, using stand-ins for the test annotations.
The Gradle build, Ktor server, browser code, Docker image and live Gemini calls have NOT been run:
the build machine had no access to Maven Central or a Gemini key.
