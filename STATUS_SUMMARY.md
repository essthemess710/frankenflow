# FrankenFlow — Current Status

**Last Updated:** 2025-12-04  
**Session:** sess_fb8136b7-de03-41fe-be23-e672b856b6e5

---

## Mission Statement

FrankenFlow is a **free, open-source, human-centered** creator opportunity intelligence platform.

**Purpose:** Democratize access to opportunity intelligence, financial literacy, creative resources, and smarter time management — not to extract revenue, sell data, or push unnecessary purchases.

**Philosophy:** Create more value. Consume less. Built for people, not platforms.

---

## What's Complete

### Vertical Slice (Working End-to-End)
✅ Receipt upload (CSV/text)  
✅ Duplicate detection  
✅ Product matching (Jaccard token similarity)  
✅ Eligibility analysis (Opportunity DNA)  
✅ Time-budget optimization (exact DP knapsack)  
✅ Content draft editor  
✅ Explicit human approval workflow  
✅ Export with enforced approval gate  

### Technical Implementation
✅ React + TypeScript + Vite scaffold  
✅ IndexedDB local-first persistence  
✅ 15 fictional demo campaigns  
✅ 10 fictional demo receipts  
✅ Chimera Engine (6 subsystems)  
✅ 21 automated tests (all passing)  
✅ Independent exhaustive-search verification  
✅ Production build (198KB JS, 60KB gzipped)  
✅ Keyboard accessibility  

### Documentation
✅ README.md (project overview)  
✅ PHILOSOPHY.md (core principles)  
✅ SUBMISSION.md (Kiroween 2026 package)  
✅ BUILD_STATUS.md (dev progress)  
✅ HANDOFF.md (collaborator context)  
✅ DECISIONS.md (architectural decisions)  
✅ PROVENANCE.md (contribution history)  
✅ BLOCKERS.md (empty — no blockers)  
✅ ACCESSIBILITY.md (keyboard nav checklist)  
✅ .gitignore (excludes node_modules, dist)  

---

## What's Pending

### Awaiting Founder Confirmation
⏳ License selection (must be open-source, protect creator autonomy)  
⏳ Verification audit approval  

### Roadmap (Blocked Until Audit Complete)
🔒 Originality Guardian (content provenance + platform policy education)  
🔒 Receipt image OCR  
🔒 Calendar export (ICS files)  
🔒 Creator Galaxy visualization  
🔒 Community contribution guidelines  
🔒 Distribution strategy  

---

## Key Principles (Hardcoded)

### What We Do
- Help creators make smarter decisions with what they already own
- Preserve transparent, inspectable decision-making
- Keep all data local (IndexedDB)
- Provide exact optimization algorithms
- Track evidence-based Opportunity DNA
- Require explicit human approval before export
- Document computational honesty (unknown stays unknown)

### What We DON'T Do
- Extract revenue from creators
- Sell personal information
- Show advertising
- Take affiliate commissions
- Encourage unnecessary purchases
- Guarantee monetization approval
- Override platform decisions
- Fabricate evidence or permissions
- Use subscription walls

---

## Technical Highlights

| Feature | Implementation | Verification |
|---------|---------------|--------------|
| Optimizer | Exact DP knapsack + conflict resolution | 3 exhaustive brute-force tests |
| Financial math | Integer cents throughout | Explicit rounding in `parsePriceCents` |
| Duplicate detection | Merchant + date + total key | 5 unit tests |
| Product matching | Jaccard token similarity | Manual inspection + demo data |
| Eligibility | Deterministic policy rules | Opportunity DNA inspection |
| Approval gate | Programmatic check in export function | Cannot be bypassed via UI |

---

## Git History

```
46169b3 Update mission: free, open-source, human-centered
a2cc059 Add SUBMISSION.md — Kiroween 2026 final package
ac50199 Add .gitignore, remove node_modules/dist from tracking, accessibility doc
15e8ee5 Phase 3 complete: working vertical slice
acd6cf9 Phase 1-2 complete: foundation, engine, tests
```

---

## Running the Project

**Development:**
```bash
npm install
npm run dev
# Open http://localhost:5173
# Click "Load Demo Data"
```

**Production build:**
```bash
npm run build
npm run preview
```

**Tests:**
```bash
npm test
# 21 tests (all passing)
```

---

## Decision Points for Founder

1. **License:** Which open-source license best aligns with the mission?
   - Suggested: MIT (permissive), GPL-3.0 (copyleft), or AGPL-3.0 (network copyleft)
   - Must ensure: free core features, community contributions encouraged, creator privacy protected

2. **Verification audit:** What specific checks are required?
   - Privacy audit (confirm no data leaks)
   - Security review (approve before roadmap features)
   - Accessibility testing (screen reader verification)

3. **Distribution:** How do creators install and run FrankenFlow?
   - GitHub Pages static hosting (easiest)
   - Downloadable HTML bundle (offline-first)
   - Electron app (desktop wrapper)
   - Browser extension (integration option)

4. **Community contributions:** What's the governance model?
   - Open to PRs? Code review process?
   - Community campaign database (opt-in shared knowledge)?

---

## Roadmap Priorities (Post-Audit)

### 1. Originality Guardian
**What:** Help creators preserve evidence of original content, ownership, editing history, and permissions while understanding platform-specific originality requirements.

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

### 2. Community Features
- Campaign database (opt-in shared knowledge)
- Eligibility requirement wiki
- Best practices documentation

### 3. Quality of Life
- Receipt image OCR (parse photos)
- Calendar export (ICS files for deadlines)
- Creator Galaxy visualization (portfolio view)
- Financial sensitivity analysis (what-if scenarios)

---

## Constraints Until Audit Complete

🚫 Cannot implement roadmap features  
🚫 Cannot select or apply license  
🚫 Cannot publish or deploy publicly  
🚫 Cannot add external dependencies (keep it lightweight)  

✅ Can update documentation  
✅ Can fix bugs  
✅ Can improve tests  
✅ Can clarify messaging  

---

## Philosophy North Star

When in doubt, ask:

> _"Does this feature help creators make smarter decisions with what they already own, or does it push them to consume more?"_

If the answer is "consume more," we don't build it.

---

🧬 **FrankenFlow** — Stitch the pieces. Illuminate the opportunities.
