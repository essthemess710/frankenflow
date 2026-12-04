# DECISIONS.md

## Project: FrankenFlow
**Last Updated:** 2025-12-03

---

## Purpose

Records architectural and significant technical decisions, the alternatives considered, and the rationale for what was chosen. This creates an audit trail and prevents relitigating resolved questions.

---

## Decision Log

### DEC-001 — Project documentation structure
**Date:** 2025-12-03  
**Status:** Accepted  
**Decision:** Establish five shared documentation files at project root: BUILD_STATUS.md, HANDOFF.md, DECISIONS.md, PROVENANCE.md, BLOCKERS.md.  
**Rationale:** Supports transparent multi-AI collaboration. Each document has a focused scope, reducing cognitive overhead when any team member needs to locate information quickly.  
**Alternatives considered:** Single combined STATUS.md — rejected because it conflates different concerns (progress tracking, historical record, blockers).

### DEC-001a — Free and open-source mission
**Date:** 2025-12-04  
**Status:** Accepted  
**Decision:** FrankenFlow is a free, open-source, human-centered platform. No subscriptions, ads, affiliate commissions, or data selling. Core functionality remains free.  
**Rationale:** Opportunity intelligence should be a public good. Surveillance-financed or rent-seeking models conflict with creator autonomy and privacy. Local-first design eliminates infrastructure costs, removing pressure to monetize users.  
**Philosophy:** Create more value. Consume less. Built for people, not platforms.  
**License:** Not yet selected — founder will confirm an appropriate open-source license that protects creator privacy and autonomy while encouraging community contributions.

---

### DEC-002 — Exact DP knapsack for time-budget optimization
**Date:** 2025-12-03  
**Status:** Accepted  
**Decision:** Use exact 0/1 dynamic programming knapsack for opportunity selection, followed by a greedy conflict-resolution pass for exclusivity tags, followed by a fill-in pass for freed capacity.  
**Rationale:** Exact algorithm is deterministic, explainable, and correct for small N (< 50 campaigns). Approximations would not be appropriate for a system presenting financial reasoning to users.  
**Alternatives considered:** Greedy by value-per-minute ratio — rejected because it does not guarantee optimal solutions. Integer LP solver — rejected due to dependency requirements and complexity.

### DEC-003 — Jaccard token similarity for product matching
**Date:** 2025-12-03  
**Status:** Accepted  
**Decision:** Match receipt product names to campaign targets using token-based Jaccard similarity. Confidence levels (exact, high, medium, low, unmatched) are exposed in the DNA.  
**Rationale:** Works without external services, tolerates minor spelling variations, and is computationally trivial.  
**Alternatives considered:** Levenshtein edit distance — rejected because it is sensitive to token order and length rather than term overlap.

### DEC-004 — Opportunity DNA as explicit evidence structure
**Date:** 2025-12-03  
**Status:** Accepted  
**Decision:** Build a structured `OpportunityDNA` object per campaign that explicitly tracks what is known, what is inferred, and what is unknown. Unknown/unverified states are preserved throughout.  
**Rationale:** Prevents the system from fabricating evidence or silently promoting uncertain conclusions to certain ones. Required by the guardrails.  
**Key principle:** A purchase proves a purchase, not usage, satisfaction, or quality.

### DEC-005 — Approval enforcement inside the export function
**Date:** 2025-12-03  
**Status:** Accepted  
**Decision:** The export function (`handleExport` in ExportView) performs a programmatic eligibility check before generating a package. The UI approval gate is redundant on purpose — the check lives in the logic, not only the layout.  
**Rationale:** Prevents bypassing the approval requirement by editing DOM state or calling the function directly.

### DEC-006 — Originality Guardian roadmap priority
**Date:** 2025-12-04  
**Status:** Accepted  
**Decision:** Add Originality Guardian as a roadmap feature to help creators preserve evidence of original content, ownership, editing history, and permissions while understanding platform-specific originality requirements.  
**Rationale:** Creators need help understanding platform policies and documenting their compliance without fabricating evidence or guaranteeing approval. The Guardian educates and documents — it does not manipulate or override platform decisions.  
**Key principle:** We help creators understand requirements. We never guarantee approval or claim to override editorial decisions.  
**Implementation blocker:** Cannot implement until verification audit is complete.
