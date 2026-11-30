# Local PostgreSQL demo

Run `docker compose up -d --wait` in this directory, then `npm install` and `DATABASE_URL=postgresql://demo:local-demo-only@127.0.0.1:5433/crm npm start`. The API listens on loopback port 3001. GET/POST /contacts and DELETE /contacts/:id use parameterized SQL. This local-only demo has no authentication; never expose it publicly. The credentials are disposable local defaults, not production secrets.
