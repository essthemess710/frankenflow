import { describe, it, expect } from 'vitest'
import { optimize } from '../optimizer'
import type { Opportunity } from '../../types'

// ============================================================
// Independent Exhaustive-Search Verification
// Brute-forces all subsets and compares result against DP.
// Ensures optimizer correctness is verifiable independently.
// ============================================================

function mockOpp(
  id: string,
  minutes: number,
  valueCents: number,
  eligible: boolean = true,
  exclusivityTags: string[] = []
): Opportunity {
  return {
    id,
    campaign: {
      id: 'camp-' + id,
      brand: 'B',
      productName: 'P',
      normalizedProductKey: 'p',
      headline: 'H',
      description: 'D',
      requiredEvidence: [],
      expiresAt: '2026-12-31',
      maxSubmissionsPerCreator: 1,
      estimatedCompensationCents: valueCents,
      compensationType: 'flat_fee',
      compensationNotes: '',
      contentTasks: [],
      estimatedTotalMinutes: minutes,
      exclusivityTags,
      isActive: true,
      isDemoData: false,
    },
    dna: {
      hasPurchaseEvidence: true,
      hasOwnedProduct: true,
      hasPublishedContent: false,
      eligibilityVerified: 'unknown',
      verificationNotes: '',
    },
    eligibility: {
      eligible,
      reasons: eligible ? ['Eligible'] : [],
      warnings: [],
      blockers: eligible ? [] : ['Not eligible'],
    },
    netValueCents: valueCents,
    incrementalCostCents: 0,
    estimatedMinutes: minutes,
    selected: false,
    contentEditedAfterApproval: false,
  }
}

/** Returns all subsets of an array */
function allSubsets<T>(arr: T[]): T[][] {
  const result: T[][] = [[]]
  for (const item of arr) {
    const current = result.map(s => [...s, item])
    result.push(...current)
  }
  return result
}

function hasExclusivityConflict(subset: Opportunity[]): boolean {
  const usedTags: string[] = []
  for (const op of subset) {
    for (const tag of op.campaign.exclusivityTags) {
      if (usedTags.includes(tag)) return true
      usedTags.push(tag)
    }
  }
  return false
}

/** Brute-force best subset */
function bruteForce(opps: Opportunity[], W: number): { ids: string[]; value: number; minutes: number } {
  const eligible = opps.filter(o => o.eligibility.eligible)
  let bestValue = 0
  let bestIds: string[] = []
  let bestMinutes = 0

  for (const subset of allSubsets(eligible)) {
    const totalMinutes = subset.reduce((s, o) => s + o.estimatedMinutes, 0)
    const totalValue = subset.reduce((s, o) => s + o.netValueCents, 0)
    if (totalMinutes <= W && !hasExclusivityConflict(subset) && totalValue > bestValue) {
      bestValue = totalValue
      bestIds = subset.map(o => o.id)
      bestMinutes = totalMinutes
    }
  }

  return { ids: bestIds, value: bestValue, minutes: bestMinutes }
}

describe('optimizer exhaustive verification', () => {
  it('matches brute-force on a small instance without exclusivity', () => {
    const opps = [
      mockOpp('a', 60, 10000),
      mockOpp('b', 90, 12000),
      mockOpp('c', 45, 7000),
      mockOpp('d', 120, 18000),
      mockOpp('e', 30, 4000),
    ]
    const W = 180

    const bf = bruteForce(opps, W)
    const dp = optimize({ opportunities: opps, availableMinutes: W })

    expect(dp.totalEstimatedCents).toBe(bf.value)
    expect(dp.totalMinutes).toBe(bf.minutes)
    expect(dp.selected.sort()).toEqual(bf.ids.sort())
  })

  it('matches brute-force with exclusivity constraints', () => {
    const opps = [
      mockOpp('a', 60, 10000, true, ['tag1']),
      mockOpp('b', 60, 12000, true, ['tag1']),  // conflicts with a
      mockOpp('c', 60, 8000, true, ['tag2']),
      mockOpp('d', 60, 9000, true, ['tag2']),   // conflicts with c
      mockOpp('e', 60, 5000, true, []),
    ]
    const W = 180

    const bf = bruteForce(opps, W)
    const dp = optimize({ opportunities: opps, availableMinutes: W })

    expect(dp.totalEstimatedCents).toBe(bf.value)
  })

  it('matches brute-force with mixed eligible/ineligible items', () => {
    const opps = [
      mockOpp('a', 60, 10000, true),
      mockOpp('b', 60, 50000, false),  // high value but ineligible
      mockOpp('c', 90, 11000, true),
      mockOpp('d', 30, 3000, false),
    ]
    const W = 120

    const bf = bruteForce(opps, W)
    const dp = optimize({ opportunities: opps, availableMinutes: W })

    expect(dp.totalEstimatedCents).toBe(bf.value)
    expect(dp.selected.sort()).toEqual(bf.ids.sort())
  })
})
