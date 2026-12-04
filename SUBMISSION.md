# FrankenFlow — Kiroween 2026 Submission

**Category:** Frankenstein
**Slogan:** Stitch the pieces. Illuminate the opportunities.
**Repository:** Pending founder approval for public release

---

## What Problem Does This Solve?

Creators — people who make sponsored content, review products, and participate in brand campaigns — face a decision every day that takes far longer than it should:

> "Based on what I already own, what campaigns I actually qualify for, and how much time I have today — what is the most financially valuable use of my time right now?"

The current process is entirely manual: dig through receipts to see what you bought, cross-reference purchase dates against campaign requirements, estimate time budgets for each task, check whether campaigns have expired, figure out which ones conflict with each other, and then hope your math is right.

Most creators either ignore campaigns they'd qualify for (too much overhead to check) or pursue ones they don't qualify for (and get rejected). Both outcomes waste time and leave money on the table.

**FrankenFlow automates that reasoning.** It answers the question correctly, shows all its work, and never claims to know more than the evidence supports.

---

## Unique Value Proposition

FrankenFlow differs from every existing creator monetization tool in three ways:

**1. Evidence-based, not opinion-based.**
Every eligibility decision is derived from actual purchase receipts. If you don't have evidence, the system says so — it does not fabricate confidence or upgrade "unknown" to "probably yes."

**2. Exact optimization, not guesswork.**
The time-budget optimizer uses a provably correct dynamic programming algorithm. The result is not "pretty good" — it is optimal for the given inputs. An independent exhaustive brute-force search in the test suite verifies this.

**3. Transparent reasoning, not a black box.**
Every decision is inspectable. The Opportunity DNA record shows what evidence was found, what was inferred, what is unknown, and why the eligibility check fired the way it did. The optimizer shows why each opportunity was selected or deferred.

No other tool in this space shows its work. FrankenFlow requires it.

---

## Why "Frankenstein"?

The Chimera Engine is built from six computational subsystems with fundamentally incompatible guarantees:

| Subsystem | Guarantee |
|---|---|
| Receipt parsing | Heuristic, probabilistic, confidence-scored |
| Opportunity DNA | Deterministic, traceable provenance |
| "Purchase ≠ usage" policy | Hardcoded boolean rules |
| Eligibility checker | Deterministic logic, campaign-specific |
| Integer-cent economics | Exact arithmetic, no floating-point |
| DP knapsack optimizer | Provably optimal exact algorithm |

A heuristic fuzzy matcher feeding a deterministic policy engine feeding an exact optimization algorithm should not work. These systems have different error models, different computational guarantees, and different failure modes.

FrankenFlow makes them work together by:

1. **Explicit handoff boundaries** — Opportunity DNA is the evidence layer that separates perception from policy. The optimizer only sees boolean eligibility and integer values; it never touches raw text.
2. **Preserved uncertainty** — unknown evidence stays unknown at every boundary. The DNA record's `eligibilityVerified` field is `'unknown'` when a receipt exists but usage cannot be confirmed. It is never promoted to `'yes'` without additional evidence.
3. **Transparent seams** — the UI shows exactly where each system's output ends and the next begins. Users can inspect every layer.

This is **computational honesty**: show the seams, preserve uncertainty, never fake confidence.

---

## Technical Implementation

### Stack
- React 18 + TypeScript, Vite 5, IndexedDB, Vitest
- Zero external APIs, zero paid services, zero tracking
- Production build: **210.72 KB JS (64.11 KB gzipped)**

### Test Suite
**60 automated tests, 0 failures** across 8 test files:

| File | Tests | What it verifies |
|---|---|---|
| `demoDates.test.ts` | 10 | Relative demo dates, receipt/campaign structure, optimizer produces results |
| `evidenceIntegrity.test.ts` | 8 | DNA construction, purchase evidence, duplicate exclusion, expiry blocking |
| `optimizer.edge.test.ts` | 12 | Zero budget, exact-fit, exclusivity, deferred list, timestamps |
| `optimizer.exhaustive.test.ts` | 3 | DP result matches brute-force on small instances (correctness proof) |
| `optimizer.test.ts` | 5 | Core selection, ineligible exclusion, exclusivity, deferred |
| `financialCorrectness.test.ts` | 9 | Integer cents, rounding, no float errors, duplicate attribution |
| `duplicateDetector.test.ts` | 5 | Dedup by merchant + date, case-insensitive |
| `receiptParser.test.ts` | 8 | CSV parsing, text parsing, edge cases |

### Key Technical Decisions

**Integer cents throughout.** All dollar amounts are stored and computed as integer cents. `parsePriceCents` performs explicit rounding and rejects invalid input. No silent floating-point arithmetic errors are possible.

**Exact DP knapsack.** The optimizer builds a full `n × W` DP table (where W is available minutes in 1-minute steps), backtracks to find the selected items, then resolves exclusivity conflicts in a greedy post-pass by value. The exhaustive test verifies that this produces the same result as checking all 2ⁿ subsets.

**Approval enforcement in code.** The export function (`handleExport` in `ExportView.tsx`) checks `opp.approvedAt && !opp.contentEditedAfterApproval` before proceeding. The UI confirmation dialog is a second gate, not the primary one. Editing a draft after approval sets `contentEditedAfterApproval: true`, which blocks export until re-approved.

**Product matching via Jaccard token similarity.** Receipt line items are tokenized and matched against campaign product names using set overlap. The match confidence score determines whether a receipt contributes purchase evidence to a campaign's DNA.

**Relative demo dates.** Demo campaign expiry dates and receipt purchase dates are computed from the current date at module load time. The demo always presents a realistic distribution: expired campaigns, urgently expiring campaigns, and future-dated campaigns — regardless of when it is run.

### Data Architecture

```
Receipt (raw input)
  → detectDuplicates()           — flag and exclude duplicates
  → matchReceiptsToTargets()     — Jaccard token similarity, confidence score
  → buildDNA()                   — structured evidence record per campaign
  → checkEligibility()           — deterministic rules, blockers, warnings
  → optimize()                   — DP knapsack, exclusivity resolution
  → Opportunity (UI state)       — draft, approval, export tracking
```

All state lives in IndexedDB. The store (`useAppStore`) manages the full lifecycle from receipt import to export.

---

## Ethical Safeguards

These commitments are enforced in code, not just disclosed in text:

| Safeguard | Enforcement |
|---|---|
| Purchase ≠ usage or satisfaction | `eligibilityVerified` is always `'unknown'` when only a receipt exists |
| Compensation is estimated, not guaranteed | Disclosed at every dollar figure in the UI and in every exported package |
| Export requires explicit human approval | `handleExport` checks approval state before writing any file |
| Edited content requires re-approval | `contentEditedAfterApproval` flag blocks export until re-approved |
| Unknown stays unknown | No code path upgrades `'unknown'` without positive evidence |
| Duplicate receipts excluded | `detectDuplicates()` flags second occurrences; DNA builder skips flagged receipts |
| Local-first | No `fetch()`, no external URLs, no analytics in production code |
| All demo data is fictional | Disclosed in footer, dashboard, and every exported package |

---

## Demo Data Design

The 15 fictional campaigns and 10 fictional receipts are designed to exercise every important state:

- **Active, eligible** — 10 campaigns with matching receipts. The demo set produces a healthy optimizer run.
- **Active, ineligible by time** — campaigns requiring more time than a typical budget allows.
- **Active, ineligible by missing secondary evidence** — campaigns requiring `product_ownership_attestation` or `published_content` in addition to a receipt.
- **Active, no receipt at all** — 5 campaigns with no matching demo receipt, demonstrating the "no evidence" path.
- **Expired** — 2 campaigns intentionally set to past dates, demonstrating the expiry blocker.
- **Urgently expiring** — 4 campaigns within 30 days, demonstrating the urgency signal.
- **Exclusivity conflicts** — campaigns share `exclusivityTags` (e.g., `foundation` and `complexion`), so the optimizer cannot select both.

---

## Application Walk-Through

**Creator Galaxy** — the landing page. Eight nodes orbit the creator center. Two are live (Receipts, Campaigns); six are planned and clearly labeled. Toggle to list view for accessibility.

**Mission Control** — the core dashboard. Load demo data, adjust the available-time slider (15 min to 8 hours), run the optimizer, and see the ranked result with selection reasons. Deferred opportunities show why they were not selected.

**Opportunities** — full detail view. Filter by all / eligible / selected. Expand any card to inspect Opportunity DNA, eligibility reasoning, write a content draft, and approve it for export.

**Receipts** — imported receipts with duplicate detection status and match confidence.

**Campaigns** — all 15 demo campaigns with compensation type, time estimate, and evidence requirements.

**Export** — download approved content packages (text). Export campaign deadlines to a calendar file (ICS). Approval enforcement is re-checked here, not just in the UI.

---

## Future Expansion

The architecture is designed for extension. New subsystems plug into the Chimera Engine at defined boundaries:

**Originality Guardian** (next planned feature) — local tracking of content creation timestamps, edit history, source documentation, and permission records. Helps creators build an evidence trail for originality claims without depending on platform goodwill.

**Receipt image OCR** — parse photos of paper receipts. The parser interface is already defined; this adds a new input method.

**Community campaign database** — opt-in, anonymized sharing of campaign data. Creators contribute what they discover; everyone benefits. No central server required for the core product.

**Financial sensitivity analysis** — what-if scenarios: "What if I had 2 more hours? What if this campaign expired next week?" The optimizer is already exact; this is a UI layer on top.

All future features will remain free, local-first by default, and optional. The core will never require a server or account.

---

## Run It

```bash
npm install
npm run dev
# Open http://localhost:5173
# Click "Load Demo Data" in Mission Control
# Adjust the time slider
# Click "⚡ Optimize My Day"
```

Production build is in `dist/`. Drop the contents of `dist/` on any static host — no server configuration required.

---

## Provenance

**Code:** Kiro (AI assistant, Kiro CLI) — all source code written during development sessions in December 2025
**Direction:** Founder — product vision, priorities, ethical commitments, all final decisions
**Architectural guidance:** Sage (ChatGPT) — strategic framing and architecture concepts in prior planning sessions
**Demo data:** Entirely fictional (all brands, products, merchants invented)
**External code:** None imported

---

## Competition Submission Checklist

- [x] Application functional and competition-ready
- [x] 60 automated tests, 0 failures
- [x] Production build verified (210.72 KB / 64.11 KB gzipped)
- [x] No secrets, credentials, or personal data in repository
- [x] No external API calls in production code
- [x] All demo data disclosed as fictional
- [x] Ethical safeguards documented and enforced in code
- [x] DEPLOYMENT.md with static hosting instructions
- [x] ACCESSIBILITY.md with keyboard navigation checklist
- [x] AUDIT_REPORT.md with independent technical verification
- [ ] License selected and LICENSE file added
- [ ] Public repository created (pending founder approval)
- [ ] Deployed to public URL (pending founder approval)

---

🧬 **FrankenFlow** — Kiroween 2026 · Frankenstein category

*Stitch the pieces. Illuminate the opportunities.*
