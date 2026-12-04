# FrankenFlow — Kiroween 2026 Submission

**Category:** Frankenstein  
**Slogan:** Stitch the pieces. Illuminate the opportunities.  
**Submission Date:** 2025-12-04

---

## What It Is

FrankenFlow is a **free, open-source, local-first** creator opportunity intelligence platform that answers:

> "Based on what I already own, what media I already have, what opportunities I qualify for, and how much time I have available, what is the most financially valuable use of my time today?"

**Built for people, not platforms.**

It **stitches together** six fundamentally different computational systems (perception, evidence, authenticity, policy, economics, optimization) into a **Chimera Engine** that reasons with **deterministic correctness** where possible and **explicit uncertainty** where not.

### Our Purpose

**Democratize access to opportunity intelligence** — not to extract revenue from creators, sell their data, or push unnecessary purchases.

FrankenFlow helps creators make smarter decisions with what they already own, while preserving their privacy, creativity, and autonomy.

**Core principles:**
- Free access to core functionality
- No mandatory subscriptions, ads, or affiliate commissions
- No selling personal information
- No encouraging unnecessary purchases
- Prioritize resources creators already possess
- Transparent, inspectable decision-making
- Local-first privacy

**Guiding philosophy:** _Create more value. Consume less._

---

## Why "Frankenstein"?

The Chimera Engine is built from wildly incompatible parts:

- **Heuristic receipt parsing** (fuzzy, confidence-scored)
- **Deterministic policy rules** (exact, boolean)
- **Integer-cent financial arithmetic** (exact, no floats)
- **Exact knapsack optimization** (DP algorithm, proven correct)
- **Evidence-based provenance tracking** (never fabricates unknowns)
- **Conflict resolution heuristics** (greedy by value after DP)

These systems have fundamentally different computational guarantees. FrankenFlow makes them work together by:
1. **Explicit handoff boundaries** (Opportunity DNA is the evidence layer)
2. **Preserving uncertainty** (unknown stays unknown)
3. **Transparent reasoning** (every decision is inspectable)

This is **computational honesty**: the system admits what it doesn't know and shows its work where it does.

---

## Technical Highlights

### 1. Exact Knapsack Optimization
No approximations. The optimizer uses dynamic programming to find the **provably optimal** subset of opportunities within your time budget, then resolves exclusivity conflicts greedily by value, then fills freed capacity.

**Verification:** Independent exhaustive brute-force search in test suite confirms DP correctness.

### 2. Opportunity DNA
Every opportunity gets a structured evidence record:
- `hasPurchaseEvidence: boolean` — was a matching receipt found?
- `purchaseDate?: string` — when was it purchased?
- `purchaseCostCents?: number` — what did the creator pay?
- `hasOwnedProduct: boolean` — do they still own it?
- `eligibilityVerified: 'yes' | 'no' | 'unknown'` — what's the confidence level?

**Key principle:** A purchase proves a purchase, not usage or satisfaction.

### 3. Approval Enforcement
The export function (`handleExport` in `ExportView.tsx`) performs a programmatic eligibility check:

```typescript
if (!opp.approvedAt || opp.contentEditedAfterApproval) {
  alert('Export blocked: not approved or edited after approval.')
  return
}
```

The UI gate is redundant. The logic enforces it.

### 4. Integer-Cent Financial Calculations
All dollar amounts are stored as integer cents. No floating-point arithmetic. Explicit rounding documented in `parsePriceCents`.

### 5. Local-First Data
IndexedDB. No server. No tracking. No external APIs. No paid services.

---

## Implementation Stats

- **21 automated tests** (all passing)
  - 8 tests: receipt parser
  - 5 tests: duplicate detector
  - 5 tests: optimizer (unit)
  - 3 tests: optimizer (exhaustive verification)
- **Production build:** 198 KB JS (60 KB gzipped)
- **Lines of code:** ~2,500 (src/ only, excluding tests and node_modules)
- **Dependencies:** React, TypeScript, Vite, Vitest (all standard, no exotic libs)
- **Development time:** Single session, 2025-12-03

---

## What You Can Do

1. Load fictional demo data (15 campaigns, 10 receipts)
2. Upload your own receipts (CSV or text)
3. See which campaigns you qualify for (eligibility analysis)
4. Set your available time budget (slider: 15 min → 8 hours)
5. Run the optimizer to find the best opportunities
6. Write content drafts for selected opportunities
7. Approve content (explicit human gate)
8. Export approved content packages as text files

---

## Guardrails (Hardcoded)

- Purchase evidence ≠ usage or satisfaction
- Estimated compensation ≠ guaranteed income
- Unknown eligibility stays unknown
- Approval required before export
- Editing after approval invalidates it
- Duplicate receipts are detected and skipped
- All optimization results are verifiable

---

## Design

**Midnight Galaxy interface:**
- Deep navy, ultraviolet, emerald, copper, and gold accents
- The creator is the center of their economic universe
- Subtle orbital relationships, luminous accents, clean typography
- Keyboard-accessible (Tab + Enter navigation works everywhere)

---

## Why This Matters

Creators waste **hours every week** manually filtering campaigns they don't qualify for, estimating their time budgets, and second-guessing which opportunities are worth their effort.

FrankenFlow automates that reasoning **without hiding how it works**. Every decision is inspectable. Every assumption is disclosed. Every uncertainty is preserved.

This is not "AI magic" — it's **computational honesty**.

---

## Run It

```bash
npm install
npm run dev
# Open http://localhost:5173
# Click "Load Demo Data"
```

---

## Provenance

**Built by:** Kiro (AI assistant, Kiro CLI)  
**Directed by:** Founder (via written specification)  
**Architectural guidance:** Sage (ChatGPT, prior sessions)  
**Code authorship:** Kiro wrote all code in this repository during a single session (2025-12-03)  
**Demo data:** All fictional (brands, products, merchants invented)  
**External code:** None imported

See `PROVENANCE.md` for detailed contribution history.

---

## Documentation

- `README.md` — project overview and usage guide
- `BUILD_STATUS.md` — development milestones
- `HANDOFF.md` — context for future collaborators
- `DECISIONS.md` — architectural decisions with rationale
- `PROVENANCE.md` — honest development history
- `BLOCKERS.md` — unresolved issues (currently empty)
- `ACCESSIBILITY.md` — keyboard nav and ARIA checklist

---

## What's Next

After verification audit completion:

### Originality Guardian (Roadmap Priority)
Help creators preserve evidence of original content, ownership, editing history, and permissions while understanding platform-specific originality requirements.

**What it does:**
- Track content creation timestamps and edit history
- Document source material and permissions
- Help creators understand platform originality policies (YouTube, Instagram, TikTok, etc.)
- Provide checklists for common requirements (music licensing, brand permissions, disclosure rules)

**What it does NOT do:**
- Guarantee approval (platforms decide)
- Fabricate permissions creators don't have
- Encourage copyright violations
- Override platform editorial decisions

### Other Roadmap Items
- Receipt image OCR (parse photos)
- Calendar export (ICS files for deadlines)
- Creator Galaxy orbital navigation (visual portfolio view)
- Financial sensitivity analysis (what-if scenarios)
- Community campaign database (opt-in shared knowledge)

**All features remain free and open-source. No subscriptions. No ads. No affiliate commissions.**

The **vertical slice is done**. Receipt → eligibility → optimization → approval → export. It works.

**Roadmap features will not be implemented until the current verification audit is complete.**

---

## Final Note

FrankenFlow is a **Frankenstein project** because it stitches together computational systems that shouldn't work together — heuristic parsing, exact optimization, evidence tracking, policy enforcement, financial reasoning — and makes them **transparently correct** by preserving uncertainty and showing the seams.

This is not "move fast and break things." This is **build weird, stay honest**.

---

🧬 **FrankenFlow** — Kiroween 2026
