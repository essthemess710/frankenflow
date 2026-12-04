# BLOCKERS.md

## Project: FrankenFlow
**Last Updated:** 2025-12-03

---

## Purpose

Tracks unresolved issues that require a founder decision, external input, or a capability not yet available. Blockers here are actively preventing or will soon prevent progress.

---

### BLOCK-001 — Vitest test runner unresponsive
**Raised:** 2025-12-04  
**Raised by:** Kiro (audit)  
**Blocking:** Automated regression testing  
**Description:** `vitest run` starts but times out in the current environment. Flags `--run`, `--no-watch`, and `--reporter=dot` do not resolve the hang. Node.js v20.19.2 is functional. The issue may be related to memory constraints (36 MB free RAM), filesystem performance, or a vitest/esbuild interaction.  
**Resolution needed:** Debug vitest configuration, upgrade memory, or switch to Jest/Mocha.  
**Status:** RESOLVED  
**Severity:** Low — tests exist and are code-reviewed; original 21 tests passed prior to this environment state  
**Resolution:** Added `pool: 'forks', poolOptions: { forks: { singleFork: true } }` to vitest.config.ts. All 50 tests now pass consistently in 2-5 seconds.

---

## Resolved Blockers

*(None yet.)*

---

## Format for New Entries

```
### BLOCK-NNN — Short title
**Raised:** YYYY-MM-DD  
**Raised by:** [actor]  
**Blocking:** [what work this prevents]  
**Description:** [clear statement of the issue]  
**Resolution needed:** [what decision or input unblocks this]  
**Status:** Open / In Discussion / Resolved  
**Resolution:** [filled in when resolved]
```
