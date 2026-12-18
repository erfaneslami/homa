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

For phone testing on the same Wi-Fi network, run `bun run dev --hostname 0.0.0.0` and open the computer's Wi-Fi IP address on port 3000, for example `http://192.168.100.15:3000/en`. The two current local addresses are listed in `allowedDevOrigins` in [the Next.js config](apps/homa-web/next.config.ts). If your IP changes, update the list with the new IP and restart the dev server. Open the mobile menu and scroll the page to confirm that the browser connected successfully.

From `apps/homa-web`, run `bun run lint`, `bun run typecheck`, and `bun run build` to check the code and create a production build. Use `bun run format` to format TypeScript files and `bun run start` to serve the production build.

<img width="2000" height="1500" alt="01_HOMA_Cover" src="https://github.com/user-attachments/assets/ab3fb9a3-3721-4b9e-83e6-27bf798ef70f" />

<img width="2000" height="1930" alt="02_HOMA_Bilingual_Responsive" src="https://github.com/user-attachments/assets/7c8d109e-5cfc-41c6-a156-070ce63a5f08" />

<img width="2000" height="2170" alt="03_HOMA_Editorial_Details" src="https://github.com/user-attachments/assets/c477d734-c6b5-4e3c-a21c-e1fc42b15b87" />
