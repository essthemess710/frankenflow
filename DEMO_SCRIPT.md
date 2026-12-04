# FrankenFlow — 3-Minute Demo Script

**Audience:** Competition judges / independent testers
**Duration:** ~3 minutes (adjust pace to audience)
**Prerequisites:** `npm run dev` running, browser open at http://localhost:5173

---

## Setup (Before You Start)

Open the app. You should see the **Creator Galaxy** — a dark orbital interface with a glowing gold star at the center. If you see data already loaded, click "Mission Control" in the nav and use the "🔄 Refresh Demo Data" button to start fresh.

---

## Minute 1 — The Problem and the Engine

**Say:**
> "Every creator faces this question: given what I already own, what campaigns do I actually qualify for, and how much time do I have — what's the best use of my time today? Right now, the answer requires manually checking receipts, campaign requirements, time estimates, and expiry dates. FrankenFlow does that reasoning automatically, and shows every step."

**Click:** "⚡ Go to Mission Control" (or the Mission Control tab in the nav)

**Say:**
> "This is Mission Control. Right now it's empty — let me load the demo data."

**Click:** "✨ Load Demo Data"

**Say:**
> "We now have 15 fictional campaigns and 10 fictional receipts. Notice the stats: some campaigns are eligible, some are not. The app has already matched your receipts to campaign requirements and checked every eligibility rule. I didn't write a single line of matching logic by hand — the Chimera Engine did it."

**Point to the stats cards:**
> "Potential Revenue is an estimate — the app says so, right there. Not a promise. And it uses that word 'estimated' everywhere. That's intentional."

---

## Minute 2 — The Optimizer

**Say:**
> "Now let me show the optimizer. I have a 4-hour budget today."

**Confirm the slider is at 4h (240 min). Click:** "⚡ Optimize My Day"

**Say:**
> "The optimizer uses exact dynamic programming — not a heuristic, not a greedy approximation. It finds the provably optimal combination of campaigns within your time budget, then resolves exclusivity conflicts. The test suite independently verifies this with a brute-force search."

**Point to the ranked list:**
> "Each selected opportunity shows why it was chosen. And below — the deferred section shows why the others didn't make it. Was it time? An exclusivity conflict? No receipt?"

**Drag the slider to 1h (60 min).**
> "Watch what happens when I cut the budget to one hour."

**The list updates automatically.**
> "The selection changes. Different campaigns fit. The optimizer recalculates every time. This is the core value: I know in 10 seconds which campaigns are worth my time today."

---

## Minute 3 — Opportunity DNA and Export

**Click:** the Opportunities tab in the nav

**Click:** any eligible opportunity card to expand it

**Say:**
> "This is Opportunity DNA — the evidence record behind every decision. It shows whether a purchase receipt was found, when it was purchased, what it cost, and critically: a note that says 'purchase confirmed, but product experience is NOT verified — a purchase doesn't prove usage or satisfaction.' That's not a disclaimer I added in the UI. It's hardcoded into the evidence layer. The system is not allowed to claim it knows things it doesn't."

**Scroll to the eligibility section:**
> "Every reason, every warning, every blocker is explicit. The ✓ marks show what was confirmed. The ⚠ marks show what's uncertain. The ✗ marks show hard blockers."

**Click:** the Export tab

**Say:**
> "Nothing can be exported without explicit human approval. I'll write a quick draft in the Opportunities tab and show you."

**(Switch to Opportunities, expand an eligible campaign, type a few words in the draft textarea, click "Save Draft", then click "✓ Approve for Export")**

**Switch back to Export.**
> "Now it appears here as approved. I click Download Package and get a plain-text file — campaign details, disclosures, my draft, deliverables. The approval timestamp is in the file. If I edit the draft after approving, the approval is revoked automatically and I have to re-approve."

**(Optional if time permits: click Export to Calendar)**
> "Or I can export all my approved campaign deadlines to a calendar file. Standard ICS format — opens in any calendar app."

---

## Closing (Optional, 20 seconds)

> "FrankenFlow answers one question correctly: what is the best use of my time today, based on what I actually own. No external APIs. No subscriptions. No data leaving the browser. Everything is local, everything is inspectable, and the system shows every step of its reasoning. That's the Frankenstein part — stitching six incompatible computational systems together through explicit boundaries and preserved uncertainty. The little monster is alive."

---

## Anticipated Questions

**"What if a creator doesn't have receipts?"**
They can still see all available campaigns in the Campaigns tab and understand what evidence they'd need. The system won't tell them they're eligible when they're not.

**"Can this be gamed? Enter fake receipts?"**
The app accepts what you give it. It is a decision-support tool, not an enforcement mechanism. It doesn't send data anywhere, so the creator is responsible for the honesty of their own inputs — just like they are with any evidence they'd submit to a brand.

**"What about platforms that don't require receipts?"**
Campaign creators define their own `requiredEvidence` list. A campaign with no receipt requirement is eligible by default if it's active and unexpired. The demo includes examples of both.

**"How does it handle real brand campaigns?"**
The demo data is entirely fictional. In a production version, the campaign feed would come from a community-maintained database or the creator's own input. The engine doesn't change — only the data source does.

**"Where does the data go?"**
Nowhere. IndexedDB in the browser. Close the tab and the data persists locally. Clear browser data and it's gone. No server, no account, no telemetry.

---

## Fallback: If Something Goes Wrong

- **App won't start:** `npm install && npm run dev`
- **Data looks stale:** Refresh Demo Data button in Mission Control footer bar
- **No eligible campaigns:** Check that demo data was loaded (should show receipts count > 0 in Mission Control)
- **Optimizer shows nothing selected:** Confirm available time is at least 30 minutes; some campaigns require 45+ minutes minimum

---

*Demo script prepared for Kiroween 2026 · FrankenFlow*
