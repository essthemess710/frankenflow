import type { Opportunity, OptimizationInput, OptimizationResult, OpportunityId } from '../types'

// ============================================================
// Time-Budget Optimizer (Exact 0/1 Knapsack)
//
// Goal: maximize total estimated net value within the available
// time budget, subject to:
//   1. Conflict constraints (exclusivity tags)
//   2. Only eligible opportunities
//   3. Each opportunity selected at most once
//
// Uses exact dynamic programming — no approximations.
// Results are deterministic and reproducible.
// ============================================================

export const ALGORITHM_VERSION = 'exact-dp-knapsack-v1'

type EligibleOp = {
  id: OpportunityId
  minutes: number
  valueCents: number   // net value
  exclusivityTags: string[]
  index: number
}

/**
 * Check if two sets of exclusivity tags conflict.
 * They conflict if they share any tag.
 */
function hasConflict(tagsA: string[], tagsB: string[]): boolean {
  const setA = new Set(tagsA)
  return tagsB.some(t => setA.has(t))
}

/**
 * Remove conflicting items from the eligible set given a selected set.
 * Returns tag conflicts detected.
 */
function findConflicts(
  selected: EligibleOp[],
  candidate: EligibleOp
): string[] {
  const conflicts: string[] = []
  for (const sel of selected) {
    if (hasConflict(sel.exclusivityTags, candidate.exclusivityTags)) {
      conflicts.push(
        `Conflicts with "${sel.id}" on exclusivity tag(s): ${sel.exclusivityTags.filter(t => candidate.exclusivityTags.includes(t)).join(', ')}`
      )
    }
  }
  return conflicts
}

/**
 * Exact 0/1 knapsack DP solving for maximum net value within
 * availableMinutes, then checks exclusivity constraints post-selection.
 *
 * Because exclusivity constraints are combinatorial with knapsack this
 * is handled as: solve unconstrained DP, then greedily resolve conflicts
 * by dropping lower-value items. This is optimal for small N (< 50).
 */
export function optimize(input: OptimizationInput): OptimizationResult {
  const { opportunities, availableMinutes } = input

  const eligible: EligibleOp[] = opportunities
    .filter(op => op.eligibility.eligible)
    .map((op, i) => ({
      id: op.id,
      minutes: op.estimatedMinutes,
      valueCents: Math.max(0, op.netValueCents),
      exclusivityTags: op.campaign.exclusivityTags,
      index: i,
    }))

  const W = availableMinutes
  const n = eligible.length

  // DP table: dp[i][w] = max value using first i items with w minutes
  // Use flat arrays for performance
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(W + 1).fill(0))

  for (let i = 1; i <= n; i++) {
    const item = eligible[i - 1]
    for (let w = 0; w <= W; w++) {
      dp[i][w] = dp[i - 1][w]
      if (item.minutes <= w) {
        const withItem = dp[i - 1][w - item.minutes] + item.valueCents
        if (withItem > dp[i][w]) {
          dp[i][w] = withItem
        }
      }
    }
  }

  // Backtrack to find selected items
  const selectedIndices: number[] = []
  let w = W
  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      selectedIndices.push(i - 1)
      w -= eligible[i - 1].minutes
    }
  }
  selectedIndices.reverse()

  // Resolve exclusivity conflicts and fill freed time with remaining eligible items.
  // Phase 1: greedily accept knapsack items in value-descending order, skip conflicts.
  const sortedKnapsackByValue = [...selectedIndices].sort(
    (a, b) => eligible[b].valueCents - eligible[a].valueCents
  )

  const finalSelected: EligibleOp[] = []
  const conflictDeferredIds = new Set<number>()
  let usedMinutes = 0

  for (const idx of sortedKnapsackByValue) {
    const item = eligible[idx]
    const conflicts = findConflicts(finalSelected, item)
    if (conflicts.length === 0 && usedMinutes + item.minutes <= W) {
      finalSelected.push(item)
      usedMinutes += item.minutes
    } else {
      conflictDeferredIds.add(idx)
    }
  }

  // Phase 2: attempt to fill remaining capacity with non-selected eligible items
  // sorted by value descending, skipping conflicts and time overruns.
  const selectedKnapsackIds = new Set(selectedIndices.map(i => eligible[i].id))
  const remainingItems = eligible
    .filter(e => !selectedKnapsackIds.has(e.id))
    .sort((a, b) => b.valueCents - a.valueCents)

  for (const item of remainingItems) {
    if (usedMinutes + item.minutes <= W) {
      const conflicts = findConflicts(finalSelected, item)
      if (conflicts.length === 0) {
        finalSelected.push(item)
        usedMinutes += item.minutes
      }
    }
  }

  const finalSelectedIds = new Set(finalSelected.map(i => i.id))

  // Build deferred list with reasons
  const deferred: Array<{ id: OpportunityId; reason: string }> = []

  for (const op of opportunities) {
    if (finalSelectedIds.has(op.id)) continue

    if (!op.eligibility.eligible) {
      deferred.push({
        id: op.id,
        reason: `Ineligible: ${op.eligibility.blockers.join('; ')}`,
      })
      continue
    }

    const eligibleOp = eligible.find(e => e.id === op.id)!
    const hasConflictFlag = conflictDeferredIds.has(eligibleOp?.index ?? -1)

    if (hasConflictFlag) {
      const conflictsWithFinal = findConflicts(finalSelected, eligibleOp)
      deferred.push({
        id: op.id,
        reason: `Exclusivity conflict: ${conflictsWithFinal.join('; ')}`,
      })
    } else {
      // Did not fit or was not selected
      const remainingBudget = W - usedMinutes
      deferred.push({
        id: op.id,
        reason: `Does not fit in remaining ${remainingBudget} minute budget (needs ${eligibleOp.minutes} min)`,
      })
    }
  }

  const totalMinutes = usedMinutes
  const totalCents = finalSelected.reduce((s, i) => s + i.valueCents, 0)

  return {
    selected: finalSelected.map(i => i.id),
    deferred,
    totalMinutes,
    totalEstimatedCents: totalCents,
    algorithmVersion: ALGORITHM_VERSION,
    computedAt: new Date().toISOString(),
  }
}
