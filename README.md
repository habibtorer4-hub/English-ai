# English Live AI

Arabic/English personal tutor PWA. No credentials are committed. The original full v0.2 ZIP is retained separately. This repository contains a directly written web version for Netlify deployment.

Netlify: publish directory `public`, functions directory `netlify/functions`, no build command. Configure server-only `GEMINI_API_KEY`, `TUTOR_PASS` (at least 16 characters), and `FREE_TIER_CONFIRMED=true` only after confirming free usage with billing disabled. The offline lessons work without those variables. No paid fallback. Do not commit passwords or API keys.


## Study memory preview

The `study-memory-v2` branch is a preview of the expanded curriculum and private Supabase learning memory. Test account sign-in, revision-checked synchronization, opt-in transcript continuity, and review exercises before merging into production. The current tutor password remains required for cloud AI. No automatic quota rotation is enabled. Do not publish to `main` merely to test this branch.


For preview deployment, configure the server-only Gemini credential in the Branch deploys context. Saving environment variables requires a fresh branch build. Keep production unchanged and test the live connection after the preview is ready.
