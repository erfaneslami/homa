<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Design and portfolio media

- Develop the visual direction with the project owner. For a new page or a major change to its look, propose a concrete direction and preview a representative section before applying it across the site. Use feedback from the preview to refine the design.
- Use generated photography and video for the fictional studio's portfolio. Choose media that fits the visual direction and check how it crops on narrow and wide layouts.

## Components

- Default to Server Components. Add `"use client"` at the smallest practical boundary when a feature needs client-side state, event handlers, or browser APIs.
- Give each component one clear responsibility. Keep JSX focused on rendering and simple conditions. Move complex transformations and reusable rules into nearby `.ts` modules. Extract a hook when client-side behavior needs to be shared or would otherwise obscure the component's rendering.
- Add a short component description when its purpose or usage needs context. Use inline comments to explain why an implementation choice matters or to record a constraint a reader could miss.
- Reuse existing shadcn/ui primitives in `components/ui/` and use Tailwind CSS for styling.

## Responsive layout

- Start with the narrow layout and use Tailwind breakpoint variants where the content needs more room. Use flexible layouts so the page adapts between breakpoints.
- For visible changes, check narrow phones, intermediate widths, and wide desktops. Resize between those widths and check for horizontal overflow, clipped content, readable text, and controls that remain reachable.

## Verification

- From `apps/homa-web/`, run `bun run lint` and `bun run typecheck` for code changes. Run `bun run build` when a change could affect production output, such as a change to routing, rendering, dependencies, or Next.js configuration.
- Review visible changes in a browser. Exercise the affected interactions and check that interactive controls remain usable with a keyboard.
