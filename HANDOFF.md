# HANDOFF.md

## Project: FrankenFlow
**Last Updated:** 2025-12-03

---

## Purpose

This document provides context for AI collaborators and team members joining or resuming work on FrankenFlow. It captures current state, active threads, and anything needed to pick up work without losing context.

---

## Team

| Role                        | Actor            |
|-----------------------------|------------------|
| Founder / Product Visionary | Human            |
| Architecture & Strategy     | Sage (ChatGPT)   |
| Primary SWE                 | Kiro (this AI)   |

---

## Project Overview

**FrankenFlow** is a local-first creator opportunity intelligence engine built for Kiroween 2026 (Frankenstein category).

**Slogan:** Stitch the pieces. Illuminate the opportunities.

**Mission:** Answer the question: "Based on what I already own, what media I already have, what opportunities I qualify for, and how much time I have available, what is the most financially valuable use of my time today?"

---

## Current State

- **Phase 3 active:** Functional user experience complete
- **Vertical slice working:** receipt upload → product matching → eligibility analysis → optimizer → approval → export
- Production build verified (198KB JS, 60KB gzipped)
- 21 automated tests passing (including exhaustive verification)

---

## Architecture

FrankenFlow uses the **Chimera Engine**, which stitches together fundamentally different computational systems:

1. **Perception:** Receipt parsing (CSV, text) and product matching (Jaccard token similarity)
2. **Evidence:** Opportunity DNA — structured provenance from purchase history
3. **Authenticity:** Purchase ≠ usage; unknown eligibility stays unknown
4. **Policy:** Deterministic eligibility checks with campaign expiration and evidence requirements
5. **Economics:** Integer-cent financial calculations, estimated net value
6. **Optimization:** Exact dynamic programming knapsack with exclusivity constraint resolution

**Data flow:**
- Receipts → Duplicate detection → Product matching
- Campaign + Evidence → Opportunity DNA → Eligibility check
- Eligible opportunities + time budget → DP optimizer (with conflict resolution)
- Selected opportunities → content drafts → human approval → export

**Guardrails enforced:**
- Local-first storage (IndexedDB)
- Explicit human approval required before export
- Editing after approval invalidates approval
- Purchase evidence does not imply satisfaction or usage
- Estimated compensation is not guaranteed income

---

## Working Conventions

- Documentation files (this file and BUILD_STATUS, DECISIONS, PROVENANCE, BLOCKERS) are updated at meaningful milestones
- Kiro operates within the `~/frankenflow` workspace only
- Architectural decisions are logged in DECISIONS.md with rationale
- Blockers requiring founder decisions are logged in BLOCKERS.md

---

## Open Questions for Sage / Founder

None at this milestone. Vertical slice is functional.

**Next steps (pending founder direction):**
- Optional enhancements (Phase 5): Creator Galaxy navigation, calendar export, receipt image OCR
- README.md content and submission format
- Any design or messaging refinements
