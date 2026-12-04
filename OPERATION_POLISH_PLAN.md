# OPERATION POLISH — Implementation Plan

**Status:** Pre-implementation — awaiting design and product audits from Claude and Grok  
**Checkpoint tag:** `v1.0.0-pre-polish` (safe rollback point)  
**Working tree at planning time:** clean, 60 tests passing, 210.72 KB build

---

## 1. Current State Findings

### Git status
Working tree is clean. No uncommitted changes. All previous session work was committed in `ee8fbbf`. The safe checkpoint is tagged `v1.0.0-pre-polish` on commit `ef774dc`.

### File inventory
No `public/` directory exists. No favicon. No logo files. No OG/social meta tags in `index.html`. The built `dist/index.html` contains only charset, viewport, and title tags.

### Source structure
```
src/
  App.tsx                        — root router (tab switch)
  index.css                      — global CSS variables and resets
  main.tsx                       — React entry point
  components/
    Card.tsx                     — Card, Badge, Button primitives
    Layout.tsx                   — global header + nav + footer shell
  views/
    GalaxyView.tsx               — landing page (orbital nav)
    DashboardView.tsx            — Mission Control
    OpportunitiesView.tsx        — opportunity detail + DNA inspector
    ReceiptsView.tsx             — receipt upload and list
    CampaignsView.tsx            — campaign browser
    ExportView.tsx               — approval-gated export
  engine/                        — Chimera Engine (do not modify during polish)
  store/                         — central state (do not modify during polish)
  storage/                       — IndexedDB layer (do not modify during polish)
  data/                          — demo data (do not modify during polish)
  types/                         — TypeScript types (do not modify during polish)
  utils/                         — calendar export (do not modify during polish)
```

### Global styling
`src/index.css` defines CSS custom properties for the full Midnight Galaxy palette:
- `--color-space-deep: #0a0e27` / `--color-space-navy: #1a1f3a` — backgrounds
- `--color-ultraviolet: #8b5cf6` / `--color-ultraviolet-bright: #a78bfa` — purple accents
- `--color-emerald-bright: #34d399` — success/eligible
- `--color-gold-bright: #fcd34d` — financial figures, headings
- `--color-copper: #d97706` — warnings
- Electric lime-green `#a3e635` / `#84cc16` — primary actions (defined inline, not in CSS vars)

The CSS variables are defined but **not consistently used in components** — views use inline hex strings rather than referencing the variables. This is the primary styling debt.

### Component primitives
`Card.tsx` exports three primitives used throughout all views:
- `Card` — dark-background container with optional colored glow + border
- `Badge` — small status pill in six color variants
- `Button` — primary/secondary/danger/ghost variants

The Button component has no `size` variant (all buttons render at the same font-size). The Card component has no `tabIndex` or keyboard event handling on click variants.

### Responsive posture
- Layout header uses `flexWrap: 'wrap'` — the nav wraps on narrow viewports
- Main content area has `maxWidth: 1400px` and `padding: 32px 24px`
- Galaxy orbital view is `1000px × 720px` fixed height — **overflows on mobile**
- Stats grid uses `repeat(auto-fit, minmax(200px, 1fr))` — adapts reasonably
- No `@media` queries exist anywhere in the codebase
- No CSS media queries exist in `index.css`
- Mobile padding on main: `32px 24px` — reasonable but not tested at 375px

### First-time experience
The landing page is **Creator Galaxy** (`GalaxyView.tsx`). A first-time visitor sees:
1. The orbital canvas with "Creator Galaxy" heading and "Navigate your creative universe" subtext
2. A gold star labeled "YOU" at the center
3. Eight orbital nodes — two lime-green (Receipts, Campaigns), six dim gray (Planned)
4. A "⚡ Go to Mission Control" button
5. A "☰ List View" toggle
6. No explanation of what FrankenFlow is or does

The first meaningful action — loading demo data — is **one tab away** (Mission Control), not visible on the landing page. The orbital metaphor is visually engaging but provides no orientation for a new user.

### Empty state detection
`DashboardView` checks `receipts.length === 0` to show the "Load Demo Data" CTA. This is the only intentional empty-state UI. The Galaxy landing page has no empty-state awareness at all.

### No onboarding state exists
There is no `hasVisited`, `hasLoadedDemo`, or first-visit flag anywhere in `useAppStore`, `db.ts`, or `localStorage`. Any onboarding implementation would be additive.

### Branding assets
- No logo file exists anywhere in the repository
- No favicon exists
- The header uses a `⚡` emoji + "FrankenFlow" text in a gradient
- The Galaxy footer uses a `🧬` emoji as a logo placeholder with explicit comment: `{/* Logo placement: add <img src="/logo.svg" ... /> here when logo is ready */}`
- The `<title>` tag is set correctly: "FrankenFlow — Stitch the pieces. Illuminate the opportunities."

### HTML `<head>` gaps
The current `index.html` is missing:
- `<link rel="icon">` (favicon)
- `<meta name="description">` (search and link previews)
- `<meta property="og:title">` / `og:description` / `og:type` (social sharing)
- `<meta name="theme-color">` (browser chrome color on mobile)
- `<meta name="twitter:card">` (Twitter/X card)

---

## 2. Problem Statement (What the Tester Reported)

> "The visual presentation is appealing, but the application's purpose is not immediately understandable to a first-time visitor."

**Root causes identified:**

1. **Landing page tells visitors nothing.** Creator Galaxy opens with an orbital map and no explanation of what FrankenFlow is, what problem it solves, or what to do first.
2. **The core action is hidden.** "Load Demo Data" is in Mission Control, not the landing page. First-time users who explore the orbital nodes find two active ones (Receipts, Campaigns) that don't explain the full workflow.
3. **Navigation labels are domain-internal.** "Mission Control," "Galaxy," and "Opportunities" are meaningful to returning users but opaque to newcomers.
4. **No progressive disclosure.** The app presents all six tabs at once with no indication of which to use first or in what order.
5. **No tagline expansion.** "Stitch the pieces. Illuminate the opportunities." is evocative but not explanatory on its own.

---

## 3. What Must Not Change

The following must be preserved exactly:

- All engine logic (`src/engine/`, `src/store/`, `src/storage/`, `src/data/`, `src/types/`, `src/utils/`)
- All 60 tests and their assertions
- The Midnight Galaxy visual identity (deep navy, ultraviolet, electric lime-green, gold)
- All ethical safeguards (approval gates, compensation disclaimers, DNA uncertainty)
- All demo data disclosures ("fictional," "not guaranteed income," etc.)
- The "purchase ≠ usage" language throughout
- The purple/emerald/gold/copper semantic color assignments
- The footer disclaimer text
- Keyboard navigation and existing ARIA attributes

---

## 4. Implementation Plan

Changes are grouped into five areas in dependency order. Each area is independently shippable.

---

### Area A — HTML Head and Branding Assets
**Files:** `index.html`, `public/` (new directory)  
**Scope:** Additive only. Zero changes to any `.tsx` file.  
**Risk:** None. These changes do not affect application logic.

**A1. Create `public/` directory and favicon**
- Add `public/favicon.svg` — a minimal SVG favicon using the brand palette
- The SVG should use `#0a0e27` background, `#a3e635` accent (the ⚡ or 🧬 motif)
- Vite automatically copies `public/` contents to `dist/` root

**A2. Add meta tags to `index.html`**
```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<meta name="description" content="FrankenFlow — Free, local-first creator opportunity intelligence. Find the most valuable use of your time based on what you already own." />
<meta property="og:title" content="FrankenFlow — Stitch the pieces. Illuminate the opportunities." />
<meta property="og:description" content="Evidence-based eligibility analysis, exact time-budget optimization, and transparent reasoning for creators. Free, local-first, no tracking." />
<meta property="og:type" content="website" />
<meta name="theme-color" content="#0a0e27" />
<meta name="twitter:card" content="summary" />
```

**A3. Logo placeholder in `public/`**
- Add `public/logo.svg` — text-based SVG of "FrankenFlow" in brand colors
- Wire it into the header (`Layout.tsx`) and Galaxy footer (`GalaxyView.tsx`)
- The Galaxy footer already has the exact comment showing where to drop it

**Logo placement points (already marked in code):**
1. `Layout.tsx` — header left, alongside the ⚡ emoji and text
2. `GalaxyView.tsx` line ~226 — footer area has explicit placeholder comment

---

### Area B — First-Time User Experience
**Files:** `src/views/GalaxyView.tsx`, `src/store/useAppStore.ts` (additive only)  
**Scope:** Add a hero explanation section to the Galaxy landing page. No new views, no routing changes.  
**Risk:** Low. Changes are purely additive to the existing view.

**B1. Hero explanation above the orbital map**

Add a brief explanation panel between the existing heading/buttons and the orbital canvas. This panel only appears when `receipts.length === 0` (same detection pattern as DashboardView's empty state). It disappears once the user has data, so it never bothers returning users.

Proposed content:
```
FrankenFlow answers one question:
"Given what I already own and how much time I have — 
 what is the most valuable use of my time today?"

Upload your receipts → See which campaigns you qualify for
→ Run the optimizer → Approve and export your content

[⚡ Try the demo — 30 seconds to see it working]  [→ Learn more]
```

The "Try the demo" button navigates to Mission Control (same as the existing "Go to Mission Control" button). The difference is explicit context: it explains what will happen.

**B2. Step indicator on Galaxy (first visit only)**

Add three numbered step chips below the heading when no data is loaded:
1. `Upload receipts` → navigates to Receipts tab
2. `Run optimizer` → navigates to Mission Control
3. `Export content` → navigates to Export tab

These are purely decorative/educational — clicking them is a convenience, not required. They disappear once receipts are present.

**B3. Navigation tooltip context (optional, low-priority)**

The nav labels "Mission Control," "Opportunities," and "Galaxy" are meaningful post-onboarding. Consider subtitle text beneath each nav label on hover, or a one-line description beneath the nav on first load. This is the most disruptive of the B-series changes and should be held for post-audit discussion.

**Store change needed (B1 + B2):**
The store already exposes `receipts` via `useAppStore`. The Galaxy view does not currently receive the store. Two options:
1. Pass `receiptsCount` as a prop from `App.tsx` to `GalaxyView` (minimal change, clean interface)
2. Call `useAppStore()` directly inside `GalaxyView` (simpler, creates direct dependency)

Option 1 is cleaner. `App.tsx` already knows `store.receipts.length` and passes it to `GalaxyView` as `hasData: boolean`.

---

### Area C — Navigation Clarity
**Files:** `src/components/Layout.tsx`  
**Scope:** Visual changes only. Navigation structure and routing are unchanged.  
**Risk:** Very low.

**C1. Add subtitle text to nav items**

Current nav items show only emoji + label. Add a one-line subtitle beneath each label that describes the tab's purpose. Only show on wider viewports (wrapping is acceptable on mobile).

| Tab | Current label | Proposed subtitle |
|---|---|---|
| Galaxy | 🌌 Galaxy | Home |
| Mission Control | ⚡ Mission Control | Optimize your day |
| Opportunities | 🔬 Opportunities | Eligibility & drafts |
| Receipts | 🧾 Receipts | Upload purchases |
| Campaigns | 📡 Campaigns | Browse campaigns |
| Export | 📦 Export | Download packages |

This adds ~1 line of text per nav item and does not change tab IDs, routing, or accessibility attributes.

**C2. Active state visual improvement**

The current active state is `rgba(139, 92, 246, 0.2)` background + gold text. Consider adding a 2px lime-green bottom border on the active tab for a stronger visual anchor, consistent with the lime-green action color used throughout.

---

### Area D — Mobile Responsiveness
**Files:** `src/index.css`, `src/views/GalaxyView.tsx`, `src/components/Layout.tsx`  
**Scope:** Add `@media` queries and fix the Galaxy orbital overflow on small screens.  
**Risk:** Medium. The Galaxy orbital view requires the most care.

**D1. Add CSS media query breakpoints to `index.css`**

Define two breakpoints as CSS custom properties:
```css
/* Breakpoints — reference only, used in @media queries */
/* Mobile: < 640px */
/* Tablet: 640px – 1024px */
/* Desktop: > 1024px */
```

**D2. Fix Galaxy orbital overflow on mobile**

The orbital canvas is `1000px × 720px` fixed. On a 375px screen it overflows by 625px horizontally.

Fix approach: when viewport is narrow, show the list view by default instead of the orbital view. The list view is already fully implemented — it just needs to be the default on mobile.

```tsx
// Detect narrow viewport for default view
const preferListView = window.innerWidth < 640
const [view, setView] = useState<'orbital' | 'list'>(preferListView ? 'list' : 'orbital')
```

This is a one-line change to the `useState` initializer. The toggle button remains so users can still switch on mobile if they want.

**D3. Reduce main padding on mobile**

Change `Layout.tsx` main padding from `32px 24px` to `16px 16px` on mobile using an inline media query or CSS class.

Since the codebase uses inline styles exclusively, the cleanest approach is to add a CSS class in `index.css`:
```css
@media (max-width: 640px) {
  .main-content { padding: 16px 12px; }
}
```
And replace the inline padding style in `Layout.tsx` with `className="main-content"`.

**D4. Nav wrapping on mobile**

The nav already uses `flexWrap: 'wrap'`, so it wraps. The issue is that all six tabs on a 375px screen produce a dense 2–3 row block that pushes content down significantly. Consider reducing the nav padding to `6px 10px` on mobile, or hiding the emoji on very narrow viewports.

---

### Area E — Product Messaging Polish
**Files:** `src/views/GalaxyView.tsx`, `src/views/DashboardView.tsx`  
**Scope:** Text and copy changes only. Zero logic changes.  
**Risk:** Negligible.

**E1. Galaxy heading and subtext**

Current:
```
Creator Galaxy
Navigate your creative universe. You are the center. Everything orbits around you.
```

The metaphor is clear but says nothing about the product. First-time visitors need to understand the tool before they can appreciate the metaphor.

Proposed revision (keeps the metaphor, adds the value):
```
Creator Galaxy
FrankenFlow finds the most valuable use of your time — based on what you already own.
No subscriptions. No tracking. All reasoning visible.
```

**E2. Mission Control primary question**

Current:
```
What is the most valuable use of my available time today?
Based on what you own, what you qualify for, and how much time you have.
```

This is already strong. No change needed here.

**E3. Demo CTA copy**

Current empty-state CTA:
```
Try FrankenFlow with 15 fictional campaigns and 10 demo receipts. 
See the full experience in action.
```

Proposed (more concrete about what will happen):
```
See the full workflow in 30 seconds: 15 fictional campaigns, 10 demo receipts, 
real eligibility analysis and time-budget optimization — all running locally in your browser.
```

**E4. Footer disclaimer**

Current footer:
```
FrankenFlow — Kiroween 2026 · All data local · Estimated compensation is not guaranteed income · 
A purchase does not prove product usage or satisfaction
```

This is correct and complete. No change needed.

---

## 5. File Modification Summary

| File | Area | Type of change |
|---|---|---|
| `index.html` | A | Add meta tags, favicon link |
| `public/favicon.svg` | A | New file |
| `public/logo.svg` | A | New file (optional, can be deferred) |
| `src/views/GalaxyView.tsx` | B, D, E | Additive: hero panel, mobile default, copy tweak |
| `src/App.tsx` | B | Pass `hasData` prop to GalaxyView |
| `src/components/Layout.tsx` | C, D | Nav subtitles, mobile padding |
| `src/index.css` | D | Media query breakpoints |

**Files that must not change:**
- All `src/engine/` files
- `src/store/useAppStore.ts`
- `src/storage/db.ts`
- `src/data/` files
- `src/types/index.ts`
- `src/utils/calendarExport.ts`
- All `src/engine/__tests__/` files

---

## 6. Test Impact

No engine, store, or data files are modified. All 60 existing tests will continue to pass unchanged.

No new tests are required for the Polish changes — they are UI/copy/meta changes with no algorithmic logic. If a `WelcomePanel` component is introduced, a simple render smoke test could be added, but this is optional.

---

## 7. Build Impact

Adding `public/favicon.svg` and `public/logo.svg` will add a small amount to the build output (SVG files are typically 1–5 KB each). The JS and CSS bundle sizes will not change meaningfully from copy or structural UI changes.

Expected build output after Polish:
```
dist/index.html         ~0.6 kB (meta tags add ~200 bytes)
dist/favicon.svg        ~1–3 kB
dist/logo.svg           ~2–5 kB (optional)
dist/assets/index.css   ~1.6 kB (small increase from media queries)
dist/assets/index.js    ~212–215 kB (small increase from new UI copy)
```

---

## 8. Implementation Sequence

Recommended order if implementing without waiting for audits:

1. **A first** — zero-risk, verifiable immediately with `npm run build`
2. **D2 (Galaxy mobile fix)** — one-line change, high impact for mobile testers
3. **E1 (Galaxy copy)** — copy-only, no structural risk
4. **B1 (Hero explanation)** — most impactful onboarding change
5. **C1 (Nav subtitles)** — clarifies navigation
6. **D3 + D4 (mobile padding/nav)** — polish, low risk
7. **B2 (Step chips)** — decorative, can be deferred
8. **B3 (Nav tooltips)** — most disruptive, hold for post-audit decision

---

## 9. Questions for the Design and Product Audits

These are the specific decisions where external audit input is most valuable:

**Design (Claude / Grok):**
1. Does the orbital Galaxy metaphor work as a landing page, or should Mission Control be the default tab for first-time visitors?
2. Should the hero explanation panel overlay the orbital canvas, appear above it, or replace it on first load?
3. Is a step indicator (numbered chips) the right onboarding pattern, or would a guided tour be more effective?
4. What is the right mobile behavior for the Galaxy orbital view — hide it, scale it, or always show list view on narrow screens?
5. Should the logo be typographic (SVG text) or iconographic (a symbol)?

**Product (Claude / Grok):**
1. Is "Creator Galaxy" the right name for the landing page, given that it explains neither the product nor the workflow?
2. Should the tab order change — e.g., Mission Control first, Galaxy second — to put the core action upfront?
3. Is "Opportunities" a sufficient label for the tab that contains the most important functionality (DNA inspector, drafts, approval)?
4. Should the demo load automatically on first visit, or should it always require an explicit click?

---

## 10. Checkpoint and Rollback

**Checkpoint:** `git tag v1.0.0-pre-polish` on commit `ef774dc`

To restore to this state at any point:
```bash
git checkout v1.0.0-pre-polish
```

Or to discard all unstaged changes without losing the commit history:
```bash
git restore .
```

The `dist/` folder is not tracked in git (per `.gitignore`). To restore a known-good build:
```bash
git checkout v1.0.0-pre-polish
npm run build
```

---

*Prepared for OPERATION POLISH pre-implementation phase*  
*Awaiting audit results from Claude and Grok before proceeding*
