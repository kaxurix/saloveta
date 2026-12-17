# Project: Interactive Digital Greeting & Invitation Platform

Default prototype design
- Use #FAF6F0 paper, #D96B43 terracotta and #2C221E ink.
- Pair Fraunces headings with Plus Jakarta Sans via next/font/google.
- Keep the 390×844 layout playful and warm. Avoid exaggerated slang.

## 1. Product Vision & Business Goal
- This is a commercial, high-conversion digital greeting & invitation template built for viral TikTok marketing.
- Every screen must deliver an immediate "wow / smile / aha!" moment on mobile within 3 seconds.
- Must feel like a bespoke, handcrafted interactive app — NEVER a generic static webpage or template.

## 2. Tech Stack & Conventions
- Framework: Next.js (App Router), TypeScript.
- Styling: Tailwind CSS (clean utility classes, custom CSS variables for theme colors).
- Animation: Framer Motion (use spring physics, staggered reveals, `AnimatePresence`, layout animations).
- Icons: Lucide React.
- Celebrations: `canvas-confetti`.
- Data Architecture: **STRICTLY** read all user-facing copy, images, audio URLs, quiz questions, memories, and vouchers from `src/data/invitationData.ts`. Do NOT hardcode copy inside UI components.

## 3. Visual Aesthetic & UI Standards
- **Mobile-First Frame:** Optimize primarily for `390x844` viewport. On desktop, center the experience inside a sleek, shadow-bordered mobile viewport frame (`max-w-[430px] mx-auto min-h-screen`) with a subtle textured outer backdrop so previews always look polished.
- **Color Palette (Warm Editorial / Tactile):**
  - Background: Soft warm cream (`#FAF6F0` or `#F7F2EA`) with subtle CSS paper-grain noise texture.
  - Primary Accent: Terracotta / Muted Coral (`#D96B43` or `#C85A32`).
  - Secondary Accent: Soft Sage / Warm Blush for subtle badges.
  - Typography Ink: Deep Espresso (`#2C221E`) for high readability — avoid pure `#000000`.
- **Typography Pairing:**
  - Load Google Fonts via `next/font/google`: an expressive editorial serif (`Playfair Display` or `Fraunces`) for headlines/emotional titles, paired with a clean modern sans-serif (`Plus Jakarta Sans` or `DM Sans`) for UI, buttons, and witty copy.
- **Anti-Generic Rules:**
  - NO harsh neon gradients, NO generic dark SaaS cards, NO cluttered thick borders.
  - Use generous whitespace, soft layered shadows, rounded tactile buttons (`active:scale-95`), and subtle glassmorphism where appropriate.

## 4. Interaction & Motion Quality
- Every interaction must have tactile feedback (scale, bounce, subtle tilt, or color shift).
- **Audio Controller:** Include a compact, floating pill/disc audio toggle (top-right corner) that gracefully handles missing `.mp3` files without throwing console errors or breaking the UI.
- **Smooth Transitions:** Moving between steps/screens (Gatekeeper -> Dodging Button -> Mini Quiz -> Memories -> Letter -> Vouchers) must use smooth `AnimatePresence` transitions so it feels like one seamless story.

## 5. Copy & Tone
- All UI text must be in natural, warm, playful, and witty Bahasa Indonesia (never stiff or robotic).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
