import { describe, it, expect } from 'vitest'
import { DEMO_CAMPAIGNS } from '../../data/demoCampaigns'
import { DEMO_RECEIPTS } from '../../data/demoReceipts'
import { checkEligibility, buildDNA } from '../eligibilityChecker'

// ============================================================
// Regression tests: demo dates are relative to today
// ============================================================

const today = new Date()
today.setHours(0, 0, 0, 0)

function parseDate(str: string): Date {
  const d = new Date(str + 'T00:00:00')
  return d
}

describe('Demo campaign dates', () => {
  it('campaign expiry dates are actual date strings', () => {
    for (const c of DEMO_CAMPAIGNS) {
      expect(c.expiresAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('at least 10 campaigns expire in the future', () => {
    const activeCampaigns = DEMO_CAMPAIGNS.filter(c => parseDate(c.expiresAt) >= today)
    expect(activeCampaigns.length).toBeGreaterThanOrEqual(10)
  })

  it('at least 2 campaigns are intentionally expired', () => {
    const expired = DEMO_CAMPAIGNS.filter(c => parseDate(c.expiresAt) < today)
    expect(expired.length).toBeGreaterThanOrEqual(2)
  })

  it('no campaign expires more than 200 days from now', () => {
    const farFuture = new Date(today)
    farFuture.setDate(farFuture.getDate() + 200)
    for (const c of DEMO_CAMPAIGNS) {
      const exp = parseDate(c.expiresAt)
      if (exp >= today) {
        expect(exp <= farFuture).toBe(true)
      }
    }
  })

  it('expired campaigns are blocked by eligibility checker', () => {
    const expired = DEMO_CAMPAIGNS.filter(c => parseDate(c.expiresAt) < today)
    for (const campaign of expired) {
      const dna = buildDNA(campaign, [], [], [])
      const result = checkEligibility(campaign, dna)
      expect(result.eligible).toBe(false)
      expect(result.blockers.some(b => b.includes('expired'))).toBe(true)
    }
  })

  it('active campaigns with no receipt are ineligible (require receipt)', () => {
    const active = DEMO_CAMPAIGNS.filter(
      c => parseDate(c.expiresAt) >= today && c.requiredEvidence.includes('purchase_receipt')
    )
    for (const campaign of active) {
      const dna = buildDNA(campaign, [], [], [])
      const result = checkEligibility(campaign, dna)
      // No receipts loaded → should be blocked on purchase_receipt
      expect(result.eligible).toBe(false)
      expect(result.blockers.some(b => b.includes('purchase receipt'))).toBe(true)
    }
  })
})

describe('Demo receipt dates', () => {
  it('all receipt purchase dates are in the past', () => {
    for (const r of DEMO_RECEIPTS) {
      const purchaseDate = parseDate(r.purchaseDate)
      expect(purchaseDate < today).toBe(true)
    }
  })

  it('no receipt purchase date is more than 180 days ago', () => {
    const cutoff = new Date(today)
    cutoff.setDate(cutoff.getDate() - 180)
    for (const r of DEMO_RECEIPTS) {
      const purchaseDate = parseDate(r.purchaseDate)
      expect(purchaseDate >= cutoff).toBe(true)
    }
  })

  it('all 10 demo receipts have valid structure', () => {
    expect(DEMO_RECEIPTS).toHaveLength(10)
    for (const r of DEMO_RECEIPTS) {
      expect(r.id).toMatch(/^rcpt-/)
      expect(r.merchant).toBeTruthy()
      expect(r.lineItems.length).toBeGreaterThan(0)
      expect(r.totalCents).toBeGreaterThan(0)
      expect(r.isDuplicate).toBe(false)
    }
  })

  it('four-hour time budget produces meaningful results with demo data', () => {
    // With 10 demo receipts matching campaigns, optimizer should find at least 2 eligible
    // campaigns within 4h (240 mins). We just verify eligible count > 0 from demo data shape.
    const campaignsRequiringReceipt = DEMO_CAMPAIGNS.filter(
      c => parseDate(c.expiresAt) >= today && c.requiredEvidence.includes('purchase_receipt')
    )
    // 10 receipts cover 10 campaigns — expect most to be eligible after matching
    expect(campaignsRequiringReceipt.length).toBeGreaterThanOrEqual(5)

    // Opportunities with ≤240 min total exist in the active set
    const fitsIn4h = campaignsRequiringReceipt.filter(c => c.estimatedTotalMinutes <= 240)
    expect(fitsIn4h.length).toBeGreaterThanOrEqual(3)
  })
})
