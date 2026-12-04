# ⚡ FrankenFlow

**Stitch the pieces. Illuminate the opportunities.**

A free, open-source, local-first creator opportunity intelligence platform built for **Kiroween 2026** (Frankenstein category).

**Built for people, not platforms.**

---

## The Problem

Creators waste hours every week on a question that should take seconds:

> _"Based on what I already own, what campaigns I qualify for, and how much time I have today — what is the most financially valuable use of my time right now?"_

Finding the answer currently means manually cross-referencing purchase receipts against campaign requirements, estimating time budgets by hand, and second-guessing which opportunities are even worth pursuing. Most creators either ignore campaigns entirely or pursue ones they don't qualify for.

FrankenFlow automates that reasoning — without hiding how it works.

---

## What It Does

1. **Upload receipts** (CSV or plain text) — your existing purchase history
2. **Match products** — fuzzy token matching links receipts to campaign requirements
3. **Build Opportunity DNA** — structured evidence records show exactly what is known and what is not
4. **Analyze eligibility** — deterministic rules check expiry, required evidence, and active status
5. **Optimize your schedule** — exact knapsack algorithm finds the highest-value combination within your available time
6. **Draft and approve content** — write your content draft, then explicitly approve it
7. **Export approved packages** — download content bundles as text files; export deadlines to a calendar (ICS)

**All data stays local.** IndexedDB only. No server. No external API calls. No tracking.

---

## The Chimera Engine

FrankenFlow stitches together six computational subsystems with fundamentally different guarantees. This is what makes it a Frankenstein project: the parts should not fit together — but they do, through explicit handoff boundaries and preserved uncertainty.

| Subsystem | What it does | Computational nature |
|---|---|---|
| **Perception** | Receipt parsing (CSV, text), product matching | Heuristic, confidence-scored |
| **Evidence** | Opportunity DNA — structured provenance from purchase history | Deterministic, traceable |
| **Authenticity** | "Purchase ≠ usage" enforcement | Policy-based, hardcoded |
| **Policy** | Eligibility rules: expiration, required evidence, active status | Deterministic, boolean |
| **Economics** | Integer-cent financial calculations, net value estimation | Exact arithmetic |
| **Optimization** | 0/1 DP knapsack with exclusivity conflict resolution | Exact algorithm |

Each subsystem hands off to the next with explicit uncertainty preservation. Where the system does not know something, it says so — it does not fabricate evidence or confidence.

---

## Opportunity DNA

Every campaign opportunity gets a structured evidence record built from your receipts:

```
hasPurchaseEvidence: boolean    — was a matching receipt found?
purchaseDate?:       string     — when was the purchase?
purchaseCostCents?:  number     — what did you pay (integer cents)?
hasOwnedProduct:     boolean    — derived from purchase evidence
hasPublishedContent: boolean    — prior published content on required platforms?
eligibilityVerified: 'yes' | 'no' | 'unknown'
verificationNotes:   string     — plain-language explanation of the finding
```

The DNA record is inspectable in the Opportunities tab. Every eligibility decision shows its reasoning — which evidence was found, which blockers fired, and which warnings apply.

---

## Optimizer

The time-budget optimizer uses exact 0/1 dynamic programming. No approximations, no greedy shortcuts for the primary selection.

**How it works:**
1. Build a DP table over `eligible opportunities × available minutes`
2. Backtrack to find the optimal subset
3. Resolve exclusivity conflicts by dropping lower-value items (greedy post-pass)
4. Fill any freed capacity from the remaining eligible set

**Verification:** An independent exhaustive brute-force search in the test suite confirms the DP result matches the optimal for all small instances. See `optimizer.exhaustive.test.ts`.

---

## Ethical Safeguards (Hardcoded)

These are enforced in code, not just in the UI:

- **A purchase does not prove usage or satisfaction.** `eligibilityVerified` is set to `'unknown'` even when a receipt exists.
- **Estimated compensation is not guaranteed income.** Disclosed in every location that shows a dollar figure.
- **Approval is required before export.** `handleExport` checks `approvedAt && !contentEditedAfterApproval` before proceeding — the UI confirmation is a second gate, not the only gate.
- **Editing after approval invalidates it.** `contentEditedAfterApproval` is set to `true` on any post-approval draft change.
- **Unknown eligibility stays unknown.** The system never upgrades `'unknown'` to `'yes'` without evidence.
- **Duplicate receipts are detected and excluded.** Prevents double-counting products in eligibility checks.
- **All financial values are integer cents.** `parsePriceCents` rounds explicitly; no silent floating-point errors.
- **Local-first by design.** No external network calls in production code.

---

## Demo Data

FrankenFlow ships with **15 fictional campaigns** and **10 fictional demo receipts**.

All brands, products, merchants, and campaigns are entirely invented. Dates are generated relative to the current date so the demo always has a realistic mix of active, expiring, and expired campaigns.

**Demo coverage:**
- 2 intentionally expired campaigns (blocked by eligibility checker)
- 4 campaigns expiring within 30 days (urgency opportunities)
- 9 active campaigns with 30–101 days remaining
- 10 receipts matching 10 of the 15 campaigns (5 ineligible by design — no receipt)
- 1 campaign with an active receipt but ineligible due to a missing secondary evidence type

Click **Load Demo Data** in Mission Control to see the full experience.

---

## Views

**Creator Galaxy** — orbital navigation showing all subsystems. You are the center. Implemented nodes navigate directly; planned nodes are clearly labeled. Toggle to list view for keyboard-only navigation.

**Mission Control** — the daily decision dashboard. Adjust your available time with the slider, run the optimizer, and see your ranked opportunity list with selection reasons and deferred explanations.

**Opportunities** — full detail view for every campaign. Filter by all / eligible / selected. Expand any card to inspect the Opportunity DNA, eligibility reasoning, write a content draft, and approve it.

**Receipts** — view imported receipts with duplicate detection status and product match confidence.

**Campaigns** — browse all 15 demo campaigns with compensation, time requirements, and evidence requirements.

**Export** — download approved content packages as text files. Export campaign deadlines to a calendar (ICS format). Approval enforcement is re-checked here.

---

## Tech Stack

| Component | Technology |
|---|---|
| UI | React 18 + TypeScript |
| Build | Vite 8.4.1 |
| Persistence | IndexedDB (local only) |
| Tests | Vitest 5.1.2 |
| Styling | Inline styles (zero CSS dependencies) |
| External APIs | None |

**Production build:** 210.72 KB JS (64.11 KB gzipped) — no CDN dependencies, no runtime fetches.

**Test suite:** 60 automated tests, 0 failures.

---

## Running Locally

**Prerequisite:** Node.js 24.x. If using nvm, run `nvm install` and `nvm use` before installing dependencies.

```bash
npm ci
npm run dev
# Open http://localhost:5173
```

Build for production:
```bash
npm run build
# Output: dist/
```

Preview the production build:
```bash
npm run preview
# Opens http://localhost:4173
```

Run tests:
```bash
npm test
```

Serve the built `dist/` folder from any static host — no server-side configuration required.

---

## Design

**Midnight Galaxy interface:**
- Deep navy background (`#0a0e27` / `#1a1f3a`)
- Soft lavender accents (`#d4a5ff`)
- Electric lime-green for actions and eligible items (`#a3e635`)
- Warm gold for financial figures and primary headings (`#fcd34d`)
- Copper for warnings and re-approval states

The creator is the center of their economic universe. Everything orbits around them. The interface exposes the engine's reasoning for anyone who wants to inspect it, while remaining approachable for non-technical users.

Keyboard navigation works throughout (Tab + Enter). Reduced-motion preference is respected in the Galaxy orbital view.

---

## What Is Not Here (By Design)

- No server-side logic (local-first by commitment)
- No authentication (all data is yours, on your device)
- No paid external APIs
- No advertising or affiliate links
- No selling your data
- No subscription walls
- No encouragement to buy things you don't already own
- No receipt image OCR (parser expects CSV or text — planned for future)
- No real brand integrations (all demo data is fictional)

**FrankenFlow does not guarantee monetization approval and does not claim to override platform decisions.** FrankenFlow provides intelligence. Platforms make final decisions. Always read and comply with platform-specific originality, disclosure, and content policies.

---

## Future Roadmap

The vertical slice is complete: receipt → product match → eligibility → optimization → approval → export. Future enhancements will build on this foundation without changing the core ethical commitments.

### Originality Guardian (Next Priority)
Help creators build and preserve evidence of original content — timestamps, edit history, source documentation, permission records — and understand platform-specific originality requirements.

**What it does:**
- Track content creation timestamps and edit history locally
- Document source material and permissions
- Provide checklists for platform originality requirements (music licensing, brand permissions, disclosure rules)

**What it does not do:**
- Guarantee approval
- Fabricate permissions
- Encourage copyright violations
- Override platform editorial decisions

### Other Planned Features
- Receipt image OCR (parse photos of receipts)
- Financial sensitivity analysis (what-if time/value scenarios)
- Community campaign database (opt-in, anonymized sharing)
- Multi-device sync (encrypted, optional)

**All features will remain free and open-source. No subscriptions. No ads. No affiliate commissions.**

---

## Known Limitations

- **Modern browsers only.** Requires ES2020 and IndexedDB support (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+). No IE11.
- **Single user, single device.** No authentication or cross-device sync (by design for now).
- **IndexedDB quota** is browser-managed (typically 50 MB+). No explicit quota error handling.
- **Receipt parser is text-based.** It does not parse receipt images. CSV and plain text formats are supported.
- **Planned Galaxy nodes** (Research, Platforms, Calendar, Compliance, Finance, Media) are visible but not yet implemented. They are clearly labeled "Planned."
- **No logo image.** The header and Galaxy footer use an emoji placeholder. A logo can be added to `public/` and wired into `GalaxyView.tsx`.

---

## Project Documentation

| File | Contents |
|---|---|
| `BUILD_STATUS.md` | Development milestones and current state |
| `HANDOFF.md` | Context for collaborators resuming work |
| `DECISIONS.md` | Architectural decisions with rationale |
| `PROVENANCE.md` | Honest development and contribution history |
| `BLOCKERS.md` | Unresolved issues requiring founder decisions |
| `DEPLOYMENT.md` | Static hosting options and deployment instructions |
| `ACCESSIBILITY.md` | Keyboard navigation and ARIA checklist |
| `AUDIT_REPORT.md` | Technical verification audit findings |
| `SUBMISSION.md` | Competition submission description |

---

## Provenance and AI Contributions

FrankenFlow was built by **Kiro (AI assistant, Kiro CLI)** under the founder's direction, with architectural and strategic guidance from **Sage (ChatGPT)** in prior planning sessions.

All code in this repository was written by Kiro. All demo data is fictional. No proprietary code was imported from other projects.

For the full contribution timeline, see `PROVENANCE.md`.

---

## License

FrankenFlow is licensed under the GNU Affero General Public License v3.0 (AGPL-3.0). See the [LICENSE](LICENSE) file for details.

---

🧬 **FrankenFlow** — where computational honesty meets creator economics.

*Kiroween 2026 · Frankenstein category*
