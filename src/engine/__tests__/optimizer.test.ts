import { describe, it, expect } from 'vitest'
import { optimize } from '../optimizer'
import type { Opportunity } from '../../types'

// ============================================================
// Optimizer Tests — verify exact knapsack results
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
      brand: 'Test Brand',
      productName: 'Test Product',
      normalizedProductKey: 'test_product',
      headline: 'Test Headline',
      description: 'Test description',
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

describe('optimize', () => {
  it('selects highest-value items within time budget', () => {
    const opps = [
      mockOpp('1', 60, 10000),   // $100 / 60m
      mockOpp('2', 120, 15000),  // $150 / 120m
      mockOpp('3', 90, 12000),   // $120 / 90m
    ]

    const result = optimize({ opportunities: opps, availableMinutes: 180 })

    // With 180 min, should select opp 2 (120m $150) + opp 1 (60m $100) = 180m $250
    expect(result.selected).toContain('1')
    expect(result.selected).toContain('2')
    expect(result.selected).not.toContain('3')
    expect(result.totalMinutes).toBe(180)
    expect(result.totalEstimatedCents).toBe(25000)
  })

  it('excludes ineligible opportunities', () => {
    const opps = [
      mockOpp('1', 60, 10000, true),
      mockOpp('2', 60, 20000, false),  // ineligible but high value
    ]

    const result = optimize({ opportunities: opps, availableMinutes: 120 })

    expect(result.selected).toContain('1')
    expect(result.selected).not.toContain('2')
    expect(result.deferred.find(d => d.id === '2')?.reason).toMatch(/Ineligible/)
  })

  it('respects exclusivity constraints', () => {
    const opps = [
      mockOpp('1', 60, 10000, true, ['coffee_brand']),
      mockOpp('2', 60, 15000, true, ['coffee_brand']),  // higher value, same tag
      mockOpp('3', 60, 8000, true, []),
    ]

    const result = optimize({ opportunities: opps, availableMinutes: 120 })

    // Should select opp 2 (highest coffee) + opp 3 (no conflict)
    // opp 1 excluded by conflict
    expect(result.selected).toContain('2')
    expect(result.selected).toContain('3')
    expect(result.selected).not.toContain('1')
  })

  it('defers items that do not fit in time budget', () => {
    const opps = [
      mockOpp('1', 120, 10000),
      mockOpp('2', 90, 8000),
    ]

    const result = optimize({ opportunities: opps, availableMinutes: 100 })

    // Only opp 2 fits
    expect(result.selected).toEqual(['2'])
    expect(result.deferred.find(d => d.id === '1')?.reason).toMatch(/Does not fit/)
  })

  it('returns empty selection when no opportunities are eligible', () => {
    const opps = [
      mockOpp('1', 60, 10000, false),
      mockOpp('2', 60, 10000, false),
    ]

    const result = optimize({ opportunities: opps, availableMinutes: 120 })

    expect(result.selected).toEqual([])
    expect(result.deferred).toHaveLength(2)
  })
})
