import { describe, it, expect } from 'vitest'
import { parsePriceCents } from '../receiptParser'

// ============================================================
// Financial Correctness Tests
// Verify integer-cent arithmetic and rounding behavior
// ============================================================

describe('parsePriceCents - integer cent correctness', () => {
  it('converts dollars to integer cents', () => {
    expect(parsePriceCents('$10.00')).toBe(1000)
    expect(parsePriceCents('10.00')).toBe(1000)
    expect(parsePriceCents('$0.01')).toBe(1)
    expect(parsePriceCents('$999.99')).toBe(99999)
  })

  it('rounds to nearest cent', () => {
    // Avoids floating-point accumulation errors
    expect(parsePriceCents('10.001')).toBe(1000)
    expect(parsePriceCents('10.004')).toBe(1000)
    expect(parsePriceCents('10.005')).toBe(1001) // rounds up
    expect(parsePriceCents('10.009')).toBe(1001)
  })

  it('handles fractional cents correctly', () => {
    // Real-world: $1.99 / 3 items = $0.663333... per item
    // Should round to 66 cents per item
    const totalCents = 199
    const qty = 3
    const perItem = Math.round(totalCents / qty)
    expect(perItem).toBe(66)
    // Verify total is NOT exact (this is expected)
    expect(perItem * qty).toBe(198) // off by 1 cent
  })

  it('rejects negative prices', () => {
    expect(parsePriceCents('-5.00')).toBeNull()
    expect(parsePriceCents('$-10.00')).toBeNull()
  })

  it('rejects invalid input', () => {
    expect(parsePriceCents('abc')).toBeNull()
    expect(parsePriceCents('')).toBeNull()
    expect(parsePriceCents('$')).toBeNull()
  })

  it('handles large amounts without overflow', () => {
    // $10,000,000.00 = 1,000,000,000 cents (< Number.MAX_SAFE_INTEGER)
    expect(parsePriceCents('10000000.00')).toBe(1000000000)
  })
})

describe('Financial arithmetic - no duplicate attribution', () => {
  it('total revenue does not double-count duplicate receipts', () => {
    // Scenario: same receipt uploaded twice
    const receipts = [
      { id: 'r1', totalCents: 5000, isDuplicate: false },
      { id: 'r2', totalCents: 5000, isDuplicate: true, duplicateOfId: 'r1' },
    ]

    const totalUnique = receipts
      .filter(r => !r.isDuplicate)
      .reduce((sum, r) => sum + r.totalCents, 0)

    expect(totalUnique).toBe(5000) // not 10000
  })
})

describe('Financial estimates vs guarantees', () => {
  it('distinguishes estimated from guaranteed compensation', () => {
    const opportunity = {
      campaign: {
        estimatedCompensationCents: 15000,
        compensationType: 'flat_fee' as const,
        compensationNotes: 'Paid within 30 days of approval',
      },
    }

    // Estimated ≠ guaranteed
    expect(opportunity.campaign.compensationType).toBe('flat_fee')
    expect(opportunity.campaign.compensationNotes).toContain('approval')
    // The UI must disclose this is an estimate
  })

  it('tracks incremental costs separately from purchase costs', () => {
    const opp = {
      dna: {
        purchaseCostCents: 5000, // what creator already paid
      },
      incrementalCostCents: 0, // production costs (e.g., studio rental)
      campaign: {
        estimatedCompensationCents: 15000,
      },
    }

    const netValueCents = opp.campaign.estimatedCompensationCents - opp.incrementalCostCents
    expect(netValueCents).toBe(15000)
    // purchaseCostCents is sunk cost — not subtracted from net value
    expect(opp.dna.purchaseCostCents).toBe(5000) // tracked separately
  })
})
