<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## The Feelgood Co. website: project rules

Scope (accepted proposal): Home and About, Next.js + Tailwind, done before 15 January 2027.
Sources: Sourcebook v1.0 for all wording, Brand Guidelines v1.1 (Dec 2026) for colour, type and logo; it adds Heritage Green #426B50 as a primary colour.
The HTML mockup is reference only. Never copy its code.

Design rules from the client brief:

- Big headers, small text, few images. Creative but corporate.
- No gradients, glow, shadows, glossy blobs, emojis, pills or pill corners, all caps, icon boxes.
- No hype words, no invented reviews or statistics, no redundant text. Sentence case everywhere.
- Left-aligned layouts. Do not centre text blocks.
- One motion idea: dots and bubbles. Slow, soft, once per section, off for reduced motion.
- Familiar patterns (Jakob's law): logo top-left to home, nav top-right, footer repeats nav.

Build rules:

- Colours come only from `@theme` in `src/app/globals.css`. The default palette, shadows and blurs are disabled.
- Headlines use `text-headline` (Sunny for now, by Salwa's choice; one token switches it to Charcoal). Body text on cream is Charcoal. Sunny is never small text. Charcoal on Sunny (3.75:1) only for large bold text.
- Sizes in rem, fluid type via `text-h1`, `text-h2`, `text-h3`, `text-display`. No fixed heights on text containers.
- Hover styles only through Tailwind `hover:` (gated to hover-capable devices). Press feedback with `active:`.
- Use `svh` for full-screen sections, never `vh`. Pad edges with `page-x` (safe-area aware).
- Every page exports metadata through `pageMetadata()` in `src/lib/seo.ts`. Every image needs meaningful alt text.
- Pages must stay static (○ in the build output). Anything dynamic needs a reason.
- Run `npm run check` before committing.
