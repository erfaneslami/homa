# Homa

The Next.js web app lives in `apps/homa-web`. Keep future applications in separate directories under `apps/`.

## Run the web app

Use Bun 1.4.2 and Node.js 22.13 or later within the 22.x release line. From the repository root, run

```powershell
cd apps/homa-web
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Next.js, usually http://localhost:3000.

From `apps/homa-web`, run `bun run lint`, `bun run typecheck`, and `bun run build` to check the code and create a production build. Use `bun run format` to format TypeScript files and `bun run start` to serve the production build.
