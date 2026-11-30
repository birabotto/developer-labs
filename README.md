# developer-labs

## Starter demonstrations

- Customer support: keyword retrieval with source attribution (optional OpenAI-compatible chat endpoint via llm.mjs).
- Mini CRM: browser contact form plus a separate React/PostgreSQL implementation.
- REST API: Node HTTP health endpoint, authenticated in-memory contact CRUD and Dockerfile.
- QA automation: Playwright contact form test.

Run `npm install`, `npm run test:starter`, `npx playwright install chromium`, and `npm run test:e2e:starter`. Run `npm run api:starter` to start the API. Open `mini-crm/index.html` for the CRM prototype. Synthetic data only.

## Extended demos

Set API_TOKEN locally before starting the API. Send Authorization: Bearer <token> to /contacts. The CRM React/TypeScript prototype runs with `npm install --prefix mini-crm/react-demo` and `npm run dev --prefix mini-crm/react-demo`. The React prototype now uses the local PostgreSQL API. The optional LLM adapter uses LLM_API_KEY, LLM_MODEL and LLM_ENDPOINT (a trusted chat completions URL). Never commit credentials. CI runs unit tests, a browser test and the React build.

## Full-stack CRM local setup

Follow `mini-crm/postgres/README.md` to start PostgreSQL and the API, then run `npm install --prefix mini-crm/react-demo` and `npm run dev --prefix mini-crm/react-demo` from the repository root. Open the local Vite URL. The dev proxy forwards `/api` to the loopback backend. This is not a public production deployment.
