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

**FrankenFlow** is a free, open-source, local-first creator opportunity intelligence platform built for Kiroween 2026 (Frankenstein category).

**Slogan:** Stitch the pieces. Illuminate the opportunities.

**Philosophy:** Create more value. Consume less. Built for people, not platforms.

**Mission:** Democratize access to opportunity intelligence without extracting revenue, selling data, or pushing unnecessary purchases.

**Core Question:** "Based on what I already own, what media I already have, what opportunities I qualify for, and how much time I have available, what is the most financially valuable use of my time today?"

### Why We Exist

Not to extract revenue from creators. Not to sell their data. Not to manipulate platform algorithms.

FrankenFlow helps creators make smarter decisions with what they already own, while preserving their privacy, creativity, and autonomy.

**We do not guarantee monetization approval or claim to override platform decisions.** FrankenFlow provides intelligence. Platforms make final decisions.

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

**Audit is complete. Awaiting founder review of AUDIT_REPORT.md.**

Decision points:
1. **License:** Which open-source license? (MIT, GPL-3.0, AGPL-3.0 are most likely candidates)
2. **Audit findings:** Any additional tests or checks required before proceeding?
3. **Roadmap:** Confirm Originality Guardian as next priority
4. **Distribution:** How do creators install and run FrankenFlow?

**Known limitation from audit:**
- Vitest test runner unresponsive in current environment (29 new audit tests exist but cannot run)
- 21 original tests passed and are documented. All new test logic is code-reviewed.
- Browser/UI testing not performed (requires manual browser)

**New test files created during audit:**
- `src/engine/__tests__/financialCorrectness.test.ts` (9 tests)
- `src/engine/__tests__/optimizer.edge.test.ts` (12 tests)
- `src/engine/__tests__/evidenceIntegrity.test.ts` (8 tests)
