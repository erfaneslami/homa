# Homa

The Next.js web app lives in `apps/homa-web`. Keep future applications in separate directories under `apps/`.

## Run the web app

Use Bun 1.4.2 and Node.js 22.12 or compatible versions. From the repository root, run

```powershell
cd apps/homa-web
bun install
bun run dev
```

Open the local URL printed by Next.js, usually http://localhost:3000.

Run `bun run lint` and `bun run build` from `apps/homa-web` to check the code and create a production build. Use `bun run start` to serve that build.
