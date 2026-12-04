import { describe, it, expect } from 'vitest'
import { optimize } from '../optimizer'
import type { Opportunity } from '../../types'

// ============================================================
// Optimizer Edge Case Tests
// Tests empty inputs, zero capacity, boundary conditions,
// fractional durations, negative/zero value, duplicates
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

describe('optimizer edge cases', () => {
  it('handles empty opportunity list', () => {
    const result = optimize({ opportunities: [], availableMinutes: 60 })
    expect(result.selected).toHaveLength(0)
    expect(result.deferred).toHaveLength(0)
    expect(result.totalMinutes).toBe(0)
    expect(result.totalEstimatedCents).toBe(0)
  })

  it('handles zero available time', () => {
    const result = optimize({
      opportunities: [mockOpp('a', 60, 10000)],
      availableMinutes: 0,
    })
    expect(result.selected).toHaveLength(0)
    expect(result.deferred).toHaveLength(1)
  })

  it('handles opportunity that takes exactly the full budget', () => {
    const result = optimize({
      opportunities: [mockOpp('a', 60, 10000)],
      availableMinutes: 60,
    })
    expect(result.selected).toContain('a')
    expect(result.totalMinutes).toBe(60)
  })

  it('excludes opportunity that exceeds the full budget by 1 minute', () => {
    const result = optimize({
      opportunities: [mockOpp('a', 61, 10000)],
      availableMinutes: 60,
    })
    expect(result.selected).toHaveLength(0)
    expect(result.deferred).toHaveLength(1)
    expect(result.deferred[0].reason).toMatch(/budget/)
  })

  it('handles all-ineligible input', () => {
    const result = optimize({
      opportunities: [
        mockOpp('a', 30, 1000, false),
        mockOpp('b', 45, 2000, false),
      ],
      availableMinutes: 240,
    })
    expect(result.selected).toHaveLength(0)
    expect(result.deferred).toHaveLength(2)
    result.deferred.forEach(d => {
      expect(d.reason).toMatch(/Ineligible/)
    })
  })

  it('handles zero-value eligible opportunity', () => {
    const result = optimize({
      opportunities: [
        mockOpp('a', 60, 0),
        mockOpp('b', 60, 5000),
      ],
      availableMinutes: 60,
    })
    // Should select b (more value) not a (zero value)
    expect(result.selected).toContain('b')
    expect(result.selected).not.toContain('a')
  })

  it('netValueCents of 0 is not selected when better option fits', () => {
    const result = optimize({
      opportunities: [
        mockOpp('a', 30, 0),
        mockOpp('b', 30, 10000),
      ],
      availableMinutes: 30,
    })
    expect(result.selected).toContain('b')
  })

  it('handles all zero-value eligible opportunities', () => {
    const result = optimize({
      opportunities: [
        mockOpp('a', 30, 0),
        mockOpp('b', 30, 0),
      ],
      availableMinutes: 60,
    })
    // Both are worth zero — might select any or none; total must be 0
    expect(result.totalEstimatedCents).toBe(0)
  })

  it('mutually exclusive opportunities cannot both be selected', () => {
    const opps = [
      mockOpp('a', 60, 10000, true, ['brand_x']),
      mockOpp('b', 60, 10000, true, ['brand_x']),
    ]
    const result = optimize({ opportunities: opps, availableMinutes: 120 })
    expect(result.selected.length).toBe(1) // exactly one, not both
    expect(
      result.selected.includes('a') && result.selected.includes('b')
    ).toBe(false)
  })

  it('mutually exclusive constraint holds even when both items fit in budget', () => {
    // Both fit in 240 min but share a tag — only one allowed
    const opps = [
      mockOpp('a', 60, 5000, true, ['coffee']),
      mockOpp('b', 60, 7000, true, ['coffee']),
      mockOpp('c', 60, 3000, true, []),
    ]
    const result = optimize({ opportunities: opps, availableMinutes: 240 })
    const selectedExclusive = result.selected.filter(id => ['a', 'b'].includes(id))
    expect(selectedExclusive.length).toBe(1) // at most one coffee brand
    expect(result.selected).toContain('c') // non-conflicting still selected
  })

  it('algorithm name and timestamp are present in result', () => {
    const result = optimize({
      opportunities: [mockOpp('a', 60, 10000)],
      availableMinutes: 120,
    })
    expect(result.algorithmVersion).toBeTruthy()
    expect(result.computedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/) // ISO timestamp
  })

  it('deferred list has an entry for every non-selected opportunity', () => {
    const opps = [
      mockOpp('a', 60, 10000),
      mockOpp('b', 60, 5000),
      mockOpp('c', 60, 3000, false),
    ]
    const result = optimize({ opportunities: opps, availableMinutes: 60 })
    // All non-selected must appear in deferred
    const allIds = opps.map(o => o.id)
    const accounted = [...result.selected, ...result.deferred.map(d => d.id)]
    expect(allIds.sort()).toEqual(accounted.sort())
  })
})
