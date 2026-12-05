# Agent Engineering Guidelines (AGENTS.md)

This document establishes operational and architectural rules for AI agents and developers working on the **Ruxio** web engineering studio platform and Resux framework codebase.

---

## 1. UI Component Reuse: Use Built-In & Project Components First

> [!IMPORTANT]
> **Do not reinvent UI controls.** Always check for and use existing project components and framework-provided built-in primitives before writing one-off native HTML elements or custom UI wrappers.

### Framework Built-In Components (`resuxjs/ui`)
Resux provides built-in, accessible, performant UI primitives. Always prefer these over raw HTML:
- **Buttons & Actions**: Use `RxButton` / `ResuxButton` instead of raw `<button>`.
- **Cards & Surfaces**: Use `RxCard` / `ResuxCard` or `.card` classes instead of ad-hoc styled divs.
- **Badges & Tags**: Use `RxBadge` / `ResuxBadge` or `.pill-badge` / `.tag` instead of arbitrary inline spans.
- **Form Controls**: Use `RxInput`, `RxTextarea`, `RxSelect`, `RxSwitch`, `RxDatePicker` instead of unmanaged `<input>` or `<textarea>` tags.
- **Overlays & Feedback**: Use `RxModal`, `RxPopover`, `RxTooltip`, `RxDropdown`, `RxAlert` instead of custom absolute floating elements.
- **Navigation & Layout**: Use `RxTabs`, `RxAccordion`, `RxDivider`, `RxSkeleton`.
- **Motion & Transitions**: Use `RxMotion`, `RxReveal`, `RxAutoAnimate`, `v-animate` instead of inline keyframe hacks.

### Project Shared Components (`components/`)
Always reuse established project components:
- **Header**: `<SiteHeader />` (`components/SiteHeader.vue`) — provides global brand navigation, language switcher, and theme toggle.
- **Footer**: `<SiteFooter />` (`components/SiteFooter.vue`) — provides persistent footer navigation and brand sign-off.
- **Interactive Demos**: `<ResumeDemo />` (`components/ResumeDemo.vue`) — Resux resumability interaction demo.
- **Code & Shell Blocks**: `<InstallBlock />` (`components/InstallBlock.vue`) — command line installation snippets with one-click copy.

### When Native HTML Is Permitted
Native HTML elements (`<button>`, `<div>`, `<form>`) are only permitted when:
1. Extending or styling core semantic page layout containers (`<main>`, `<header>`, `<nav>`, `<article>`, `<section>`, `<footer>`).
2. Scoped within an existing project component that specifically wraps or provides low-level interactive surfaces.
3. Performance-sensitive low-level pointer hit targets.
Whenever native elements are necessary, they must be fully accessible, keyboard-operable, and styled strictly using CSS design tokens (`public/styles.css`).

---

## 2. Component & Composable Architecture

- **No Monolithic Components**: Never place an entire page workflow, complex form, or large state machine inside a single component.
- **Route Pages Are Orchestrators**: Files in `pages/` must remain focused on routing, metadata (`useSeoMeta`), layout structure, and composing child components.
- **Extract Composables**: Move validation logic, multi-step state machines, timers, calculations, and persistence into focused composables (`composables/`) or pure TypeScript utility functions (`utils/`).
- **Single Responsibility**: Prefer small, focused components with clear props and emits. Keep components primarily responsible for template rendering, bilingual bindings, and event handling.
- **Named Emits**: Always use typed named tuple syntax for `defineEmits` (e.g., `defineEmits<{ (e: 'submit', payload: FormData): void }>()`).

---

## 3. Bilingual (English & Arabic RTL) Architecture

Ruxio is a dual-language (English LTR and Arabic RTL) application. Every user-facing UI element must adhere to these bilingual rules:

1. **Dual Spans Required**: Every visible label, heading, button text, lede, badge, or error message must provide both translations:
   ```html
   <span class="en">English Text</span>
   <span class="ar" lang="ar">النص بالعربية</span>
   ```
2. **Never Hardcode Monolingual Text**: Never add UI text in only English or only Arabic.
3. **CSS Language Selectors**: The project relies on CSS selectors for instant, zero-re-render language switching:
   - `html[lang="ar"] .en { display: none !important; }`
   - `html[lang="en"] .ar { display: none !important; }`
4. **Direction & Typography**:
   - English typography uses **Bricolage Grotesque**.
   - Arabic typography uses **IBM Plex Sans Arabic** with appropriate line heights.
   - Respect reading order and flip directional arrows/chevrons in RTL.
5. **No Unicode Mojibake**:
   - Keep source files ASCII/UTF-8 clean. Avoid raw emoji characters in source templates to prevent encoding regressions.
   - Use tokenized SVG icons (`RxIcon` or inline SVG with accessible labels).

---

## 4. Multi-Layer Language & Theme Persistence

Resux is an HTML-first resumable framework that manages client head attributes through `applyHead()`. To guarantee zero-flash and prevent navigation from reverting Arabic back to English, the following 3 layers must remain intact:

1. **Server Middleware (`server/middleware/theme-init.ts`)**:
   - Detects `rx-lang` and `rx-theme` from query parameters and cookies on SSR.
   - Rewrites `<html lang="..." dir="...">` before the first byte is streamed to the browser.
2. **Root Synchronous Bootstrap (`app.vue`)**:
   - Renders an inline bootstrap script before page content.
   - Executes synchronously during initial HTML parsing before first paint, reading `localStorage` / cookies.
3. **Client Plugin & MutationObserver Guard (`plugins/theme-lang.client.ts`)**:
   - Observes `document.documentElement` for changes to `lang`, `dir`, and `data-theme`.
   - Intercepts Resux router attribute resets during `navigateTo()` and instantly restores the stored language.
   - Listens to `resux:page:finish`, `resux:page-ready`, and `popstate` events.
4. **State Mutation Sequence**:
   - When updating language or theme programmatically, always update `localStorage` and `cookie` **before** updating `document.documentElement` attributes.

---

## 5. Coding Standards & Lean Implementation (YAGNI)

- **Minimal & Necessary (YAGNI)**: Do not write speculative features, unnecessary helper wrappers, or redundant abstractions. Implement only what is directly required.
- **Exact File Links**: When communicating in reviews or handoffs, reference files using clickable markdown links with forward slashes (`file:///path/to/file`).
- **Strict Verification Standards**:
  - Always run `npm run typecheck` (`vue-tsc --noEmit`) to verify 0 type errors before finalizing work.
  - Test client behavior in the browser across all multi-page routes (`/`, `/resux`, `/work`, `/services`, `/contact`).
  - Verify both English and Arabic transitions before declaring any task complete.

---

## 6. Resux Build, SEO Audit & Vercel Deployment Notes

- **Windows CLI & Package Scripts**: Prefer `npm.cmd`, `npx.cmd`, and `vercel.cmd` in Windows PowerShell to avoid `*.ps1` execution/pipeline hangs during uploads and builds.
- **Vercel Deployment**: Use remote production builds (`vercel.cmd deploy --prod --yes`) rather than `--prebuilt` from Windows so Nitro/Resux packages native Linux binaries (e.g., `sharp`) cleanly, and ensure `RESUX_HALAL_REPORT_SIGNING_SECRET` and `SITE_URL` are configured on Production via `--value ... --yes`.
- **Resux Compiler & TypeScript Guardrails**:
  - Import `ref` and `computed` explicitly from `"vue"` inside `<script setup>` when used in typed templates so `vue-tsc` unwraps `ComputedRef` accurately.
  - Avoid `~/` path aliases inside `server/middleware/*.ts` on `resuxjs@0.4.0-beta.8` (`buildServerBundle` treats `~/` as external there).
  - Avoid `v-model="obj.prop"` on `resuxjs@0.4.0-beta.8` (resets inputs cleanly when miscompiled); prefer uncontrolled `<form>` + `FormData` helpers in `~/shared/*`. Also name POST endpoints `server/api/name.ts` checking `event.method !== "POST"` rather than `.post.ts` on `0.4.0-beta.8`.
  - Avoid inline template-literal helper arrows and `import type { ... }` inside `<script setup>` on `resuxjs@^1.4.0`; keep helper types/factories in `shared/` (`createInitial*()`).
  - Avoid `v-model.number` / `<select v-model>` on `resuxjs@^1.4.0` (assigns strings or resets options on patch); use `@input` + numeric helpers and segmented buttons.
  - Handlers invoked with arguments (`@click="fn(arg)"`) compile to synchronous wrappers that ignore promises; keep such handlers synchronous or invoke a no-arg `@submit.prevent` handler so `applyPatches()` awaits completion.
  - Guard `[data-rx-hydrate]` `localStorage` restoration inside `plugins/*.client.ts` with a `WeakSet` + attribute flag, because `applyPatches()` dispatches `resux:page:finish` on DOM block updates and otherwise triggers infinite loops.
- **Automated SEO, GEO, AEO & OG Validation**: Every site in this workspace group (`ruxio-site`, `miqyas-vitals`, `qalam-press`, `khatwa-lms`) must include per-route metadata, Schema.org JSON-LD + visible AEO FAQ blocks, `/llms.txt` + `/llms-full.txt`, `robots.txt` AI crawler rules, `sitemap.xml`, and `1200x630` raster OG images verified via `npm.cmd run test:seo` (`PORT=3001` or `AUDIT_ORIGIN="<liveUrl>"`).
