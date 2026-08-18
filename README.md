# URL Shortner

Simple URL shortener service (Express + Sequelize + PostgreSQL/Supabase).

## Prerequisites

- Node.js (14+)
- npm
- A PostgreSQL database (Supabase or self-hosted)

## Setup

1. Install dependencies

```bash
npm install
```

2. Create a `.env` file in the project root with the following values:

```
DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<database>
PORT=3000
```

3. Start the dev server

```bash
npm run dev
```

## Troubleshooting

- If you see `getaddrinfo ENOENT <host>`:
  - Verify the `DATABASE_URL` host in the `.env` file is correct.
  - Check DNS resolution from your machine:

```bash
nslookup <your-db-host>
```

- We avoid forcing a specific DNS resolver in code. If you previously edited `src/config/db.js` to call `dns.setServers(...)`, remove that change so the OS resolver is used.

- If the app still crashes on DB connect, ensure network access to the DB host (firewall/VPC rules) and credentials are valid.

## Project files

- `server.js` — app entry
- `src/config/db.js` — Sequelize/DB initialization
- `src/features/url/*` — URL feature controllers, routes, model, service

## Next steps

- Run the server and verify the DB connection. If you want, I can run the dev server here and capture output.

---

MIT
