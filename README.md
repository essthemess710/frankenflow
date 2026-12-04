# ⚡ FrankenFlow

**Stitch the pieces. Illuminate the opportunities.**

A free, open-source, local-first creator opportunity intelligence platform built for **Kiroween 2026** (Frankenstein category).

**Built for people, not platforms.**

---

## The Mission

Creators face an overwhelming question every day:

> _"Based on what I already own, what media I already have, what opportunities I qualify for, and how much time I have available, what is the most financially valuable use of my time **today**?"_

FrankenFlow answers that question with **evidence-based reasoning**, **deterministic optimization**, and **radical transparency** about what it knows and what it doesn't.

### Our Purpose

**Democratize access to opportunity intelligence.**  
Not to extract revenue from creators. Not to sell their data. Not to push unnecessary purchases.

FrankenFlow helps creators make smarter decisions with what they already own, while preserving their privacy, creativity, and autonomy.

**Core Principles:**

- Free access to core functionality
- No mandatory subscriptions
- No advertising or affiliate commission deductions
- No selling personal information
- No encouragement of unnecessary purchases
- Prioritize resources creators already possess
- Protect human creativity and authentic expression
- Preserve transparent, inspectable decision-making
- Maintain local-first privacy
- Minimize infrastructure and operating expenses
- Encourage community contributions and shared knowledge

**Guiding Philosophy:**

> _Create more value. Consume less._

---

## What It Does

1. **Upload receipts** (CSV or text) — your purchase history
2. **Match products** — fuzzy matching against campaign requirements
3. **Analyze eligibility** — build evidence-based Opportunity DNA for each campaign
4. **Optimize your time** — exact knapsack algorithm finds the best opportunities within your available time budget
5. **Draft and approve content** — write your content, explicitly approve it
6. **Export approved packages** — download content bundles ready for submission

**All data stays local.** No external APIs. No server uploads. No tracking. Just you and IndexedDB.

---

## The Chimera Engine

FrankenFlow stitches together six computational systems with fundamentally different guarantees:

| Subsystem       | What it does                                 | Computational nature       |
|-----------------|----------------------------------------------|----------------------------|
| **Perception**  | Receipt parsing, product matching            | Heuristic, confidence-scored |
| **Evidence**    | Opportunity DNA — structured provenance      | Deterministic, traceable    |
| **Authenticity**| "Purchase ≠ usage" enforcement               | Policy-based                |
| **Policy**      | Eligibility checks, expiration, exclusivity  | Deterministic rules         |
| **Economics**   | Integer-cent financial reasoning             | Exact arithmetic            |
| **Optimization**| DP knapsack + conflict resolution            | Exact algorithm             |

This is the **Chimera:** a system built from wildly different reasoning modes, stitched together with explicit handoff boundaries.

---

## Guardrails (Hardcoded)

- **A purchase does not prove usage or satisfaction.** Opportunity DNA tracks what is known vs. inferred.
- **Estimated compensation is not guaranteed income.** Clearly disclosed everywhere.
- **Approval is required before export.** Editing content after approval invalidates it.
- **Unknown eligibility stays unknown.** The system does not fabricate evidence.
- **All financial values are integer cents.** Explicit rounding, no silent float errors.
- **Duplicates are detected and skipped.** Prevents double-counting.
- **Optimization is exact, not approximate.** Verified with independent exhaustive search.

---

## Demo Data

FrankenFlow ships with **15 fictional campaigns** and **10 fictional receipts** for demonstration. All brands, products, and merchants are entirely invented. Click "Load Demo Data" to see the full experience.

---

## Tech Stack

- **React 18 + TypeScript** — type-safe UI
- **Vite 5** — fast dev + build
- **IndexedDB** — local-first persistence
- **Vitest** — 21 automated tests (all passing)
- **Zero external APIs** — no paid services, no tracking

Production build: **198 KB** (60 KB gzipped)

---

## Run Locally

```bash
npm install
npm run dev
# Open http://localhost:5173
```

Build for production:
```bash
npm run build
npm run preview
```

Run tests:
```bash
npm test
```

---

## Design

**Midnight Galaxy interface:**
- Deep navy, ultraviolet, emerald, copper, and gold accents
- The creator is the center of their economic universe
- Subtle orbital relationships, luminous accents, clean typography
- Keyboard-accessible (all interactive elements are navigable with Tab + Enter)

The interface must feel **welcoming to non-technical creators** while **exposing meaningful computational reasoning** for those who want to inspect it.

---

## Verification

All optimization results are **independently verified** via exhaustive brute-force search in the test suite (`optimizer.exhaustive.test.ts`). This ensures the DP knapsack implementation is correct and complete.

---

## What's NOT Here (By Design)

- No server-side logic (local-first)
- No authentication (you are always "you")
- No external paid APIs
- No advertising or affiliate links
- No selling your data
- No subscription walls
- No encouragement of unnecessary purchases
- No receipt image OCR (parser expects CSV/text — planned for future)
- No real brand integrations (all demo data is fictional)
- No calendar export (roadmap item)
- No "Creator Galaxy" visualization (roadmap item)

**We do not guarantee monetization approval or claim that this software can override platform decisions.**  
FrankenFlow provides intelligence. Platforms make final decisions. Always read and comply with platform-specific originality, disclosure, and content policies.

---

## Future Roadmap

After verification audit completion, planned enhancements:

### Originality Guardian
Help creators preserve evidence of original content, ownership, editing history, and permissions while understanding platform-specific originality requirements.

**What it does:**
- Track content creation timestamps and edit history
- Document source material and permissions
- Help creators understand platform-specific originality policies (YouTube, Instagram, TikTok, etc.)
- Provide checklists for common originality requirements (music licensing, brand permissions, disclosure rules)
- **Never guarantee approval** — only help creators understand and document requirements

**What it does NOT do:**
- Override platform decisions
- Fabricate permissions you don't have
- Encourage copyright violations
- Claim to know what platforms will approve

### Other Roadmap Items
- Receipt image OCR (parse photos)
- Calendar export (ICS files for deadlines)
- Creator Galaxy orbital navigation (visual portfolio view)
- Financial sensitivity analysis (what-if scenarios)
- Community campaign database (opt-in shared knowledge)

**All features remain free and open-source.**

---

## Provenance & AI Contributions

This project was developed by **Kiro (AI assistant)** under the founder's direction. Architectural guidance and strategic framing were provided by **Sage (ChatGPT)** in prior sessions.

**All code in this repository** was written by Kiro during a single development session on 2025-12-03. No proprietary code was imported from other projects. All demo data is fictional.

For detailed contribution history, see `PROVENANCE.md`.

---

## Questions?

Read the docs:
- `BUILD_STATUS.md` — development progress
- `HANDOFF.md` — context for collaborators
- `DECISIONS.md` — architectural decisions with rationale
- `PROVENANCE.md` — honest development history
- `BLOCKERS.md` — unresolved issues (currently empty)

---

## License

**Not yet selected.** The founder will choose an appropriate open-source license that ensures:
- Free access to core functionality
- Community contributions are encouraged
- Commercial exploitation restrictions (if applicable)
- Protection of creator privacy and autonomy

License selection pending founder confirmation.

---

## Kiroween 2026 Submission

**Category:** Frankenstein  
**Slogan:** Stitch the pieces. Illuminate the opportunities.  
**Built by:** Kiro (AI), directed by the founder, with architectural input from Sage (AI)  
**Submitted:** 2025-12-04

---

🧬 **FrankenFlow** — where computational honesty meets creator economics.
