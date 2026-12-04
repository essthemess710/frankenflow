import { describe, it, expect } from 'vitest'
import { buildDNA, checkEligibility } from '../eligibilityChecker'
import type { Campaign, Receipt } from '../../types'

// ============================================================
// Evidence and Opportunity DNA Integrity Tests
// Verify that inferred information never becomes verified
// without supporting evidence.
// ============================================================

function mockCampaign(): Campaign {
  return {
    id: 'camp-test',
    brand: 'TestBrand',
    productName: 'TestProduct',
    normalizedProductKey: 'testbrand_testproduct',
    headline: 'Test Campaign',
    description: 'Test',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: '2026-12-31',
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 10000,
    compensationType: 'flat_fee',
    compensationNotes: '',
    contentTasks: [],
    estimatedTotalMinutes: 60,
    exclusivityTags: [],
    isActive: true,
    isDemoData: false,
  }
}

function mockReceipt(productName: string): Receipt {
  return {
    id: 'rcpt-test',
    purchaseDate: '2025-11-15',
    merchant: 'Store',
    lineItems: [{ productName, quantityPurchased: 1, unitPriceCents: 5000 }],
    totalCents: 5000,
    rawInput: 'Store, 2025-11-15, ' + productName + ', 1, $50.00',
    source: 'manual',
    importedAt: new Date().toISOString(),
    isDuplicate: false,
  }
}

describe('Opportunity DNA - evidence integrity', () => {
  it('purchase evidence is verified when matching receipt exists', () => {
    const campaign = mockCampaign()
    const receipts = [mockReceipt('TestProduct')]
    const matches = [
      {
        receiptId: 'rcpt-test',
        productName: 'TestProduct',
        normalizedName: 'TestProduct',
        brand: 'TestBrand',
        confidence: 'exact' as const,
      },
    ]

    const dna = buildDNA(campaign, receipts, matches, [])

    expect(dna.hasPurchaseEvidence).toBe(true)
    expect(dna.purchaseDate).toBe('2025-11-15')
    expect(dna.purchaseCostCents).toBe(5000)
    expect(dna.hasOwnedProduct).toBe(true)
  })

  it('purchase evidence is false when no matching receipt exists', () => {
    const campaign = mockCampaign()
    const receipts = [mockReceipt('DifferentProduct')]
    const matches = [
      {
        receiptId: 'rcpt-test',
        productName: 'DifferentProduct',
        normalizedName: 'DifferentProduct',
        brand: 'OtherBrand',
        confidence: 'unmatched' as const,
      },
    ]

    const dna = buildDNA(campaign, receipts, matches, [])

    expect(dna.hasPurchaseEvidence).toBe(false)
    expect(dna.purchaseDate).toBeUndefined()
    expect(dna.purchaseCostCents).toBeUndefined()
    expect(dna.hasOwnedProduct).toBe(false)
  })

  it('eligibilityVerified remains unknown when receipt exists', () => {
    // Key principle: a purchase does NOT prove usage or satisfaction
    const campaign = mockCampaign()
    const receipts = [mockReceipt('TestProduct')]
    const matches = [
      {
        receiptId: 'rcpt-test',
        productName: 'TestProduct',
        normalizedName: 'TestProduct',
        brand: 'TestBrand',
        confidence: 'exact' as const,
      },
    ]

    const dna = buildDNA(campaign, receipts, matches, [])

    expect(dna.eligibilityVerified).toBe('unknown')
    expect(dna.verificationNotes).toContain('NOT verified')
    expect(dna.verificationNotes).toContain('purchase does not prove')
  })

  it('duplicate receipts are excluded from DNA calculation', () => {
    const campaign = mockCampaign()
    const r1 = mockReceipt('TestProduct')
    r1.id = 'rcpt-1'
    const r2 = { ...mockReceipt('TestProduct'), id: 'rcpt-2', isDuplicate: true, duplicateOfId: 'rcpt-1' }

    const matches = [
      {
        receiptId: 'rcpt-1',
        productName: 'TestProduct',
        normalizedName: 'TestProduct',
        brand: 'TestBrand',
        confidence: 'exact' as const,
      },
      {
        receiptId: 'rcpt-2',
        productName: 'TestProduct',
        normalizedName: 'TestProduct',
        brand: 'TestBrand',
        confidence: 'exact' as const,
      },
    ]

    const dna = buildDNA(campaign, [r1, r2], matches, [])

    // DNA should only count rcpt-1 (the original)
    expect(dna.hasPurchaseEvidence).toBe(true)
    expect(dna.purchaseCostCents).toBe(5000) // not 10000 (double-counted)
  })
})

describe('Eligibility checking - expiration and active status', () => {
  it('blocks expired campaigns', () => {
    const campaign = {
      ...mockCampaign(),
      expiresAt: '2020-01-01', // expired
    }
    const dna = buildDNA(campaign, [], [], [])
    const result = checkEligibility(campaign, dna)

    expect(result.eligible).toBe(false)
    expect(result.blockers.some(b => b.includes('expired'))).toBe(true)
  })

  it('allows campaigns expiring in the future', () => {
    const campaign = {
      ...mockCampaign(),
      expiresAt: '2030-12-31', // far future
    }
    const dna = buildDNA(campaign, [], [], [])
    const result = checkEligibility(campaign, dna)

    // Will still have blockers (missing receipt), but not expiration
    expect(result.blockers.some(b => b.includes('expired'))).toBe(false)
  })

  it('blocks inactive campaigns', () => {
    const campaign = {
      ...mockCampaign(),
      isActive: false,
    }
    const dna = buildDNA(campaign, [], [], [])
    const result = checkEligibility(campaign, dna)

    expect(result.eligible).toBe(false)
    expect(result.blockers.some(b => b.includes('no longer accepting'))).toBe(true)
  })

  it('warns about unverified eligibility even when purchase exists', () => {
    const campaign = mockCampaign()
    const receipts = [mockReceipt('TestProduct')]
    const matches = [
      {
        receiptId: 'rcpt-test',
        productName: 'TestProduct',
        normalizedName: 'TestProduct',
        brand: 'TestBrand',
        confidence: 'exact' as const,
      },
    ]

    const dna = buildDNA(campaign, receipts, matches, [])
    const result = checkEligibility(campaign, dna)

    expect(result.warnings.some(w => w.includes('does not verify'))).toBe(true)
    expect(result.warnings.some(w => w.includes('not guaranteed'))).toBe(true)
  })
})
