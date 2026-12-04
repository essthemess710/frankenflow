import { describe, it, expect } from 'vitest'
import { detectDuplicates } from '../duplicateDetector'
import type { Receipt } from '../../types'

function makeReceipt(id: string, merchant: string, date: string, totalCents: number): Receipt {
  return {
    id,
    purchaseDate: date,
    merchant,
    lineItems: [{ productName: 'Test Item', quantityPurchased: 1, unitPriceCents: totalCents }],
    totalCents,
    rawInput: `${merchant}, ${date}, Test Item, $${(totalCents/100).toFixed(2)}`,
    source: 'manual',
    importedAt: new Date().toISOString(),
    isDuplicate: false,
  }
}

describe('detectDuplicates', () => {
  it('marks no duplicates when all receipts are unique', () => {
    const receipts = [
      makeReceipt('r1', 'Store A', '2025-11-01', 1000),
      makeReceipt('r2', 'Store B', '2025-11-01', 1000),
      makeReceipt('r3', 'Store A', '2025-11-02', 1000),
    ]
    const result = detectDuplicates(receipts)
    expect(result.every(r => !r.isDuplicate)).toBe(true)
  })

  it('marks second occurrence as duplicate', () => {
    const receipts = [
      makeReceipt('r1', 'Store A', '2025-11-01', 1000),
      makeReceipt('r2', 'Store A', '2025-11-01', 1000),
    ]
    const result = detectDuplicates(receipts)
    expect(result[0].isDuplicate).toBe(false)
    expect(result[1].isDuplicate).toBe(true)
    expect(result[1].duplicateOfId).toBe('r1')
  })

  it('is case-insensitive on merchant name', () => {
    const receipts = [
      makeReceipt('r1', 'Store A', '2025-11-01', 1000),
      makeReceipt('r2', 'store a', '2025-11-01', 1000),
    ]
    const result = detectDuplicates(receipts)
    expect(result[1].isDuplicate).toBe(true)
  })

  it('does not flag same merchant on different dates', () => {
    const receipts = [
      makeReceipt('r1', 'Store A', '2025-11-01', 1000),
      makeReceipt('r2', 'Store A', '2025-11-02', 1000),
    ]
    const result = detectDuplicates(receipts)
    expect(result.every(r => !r.isDuplicate)).toBe(true)
  })

  it('does not flag same merchant+date with different totals', () => {
    const receipts = [
      makeReceipt('r1', 'Store A', '2025-11-01', 1000),
      makeReceipt('r2', 'Store A', '2025-11-01', 2000),
    ]
    const result = detectDuplicates(receipts)
    expect(result.every(r => !r.isDuplicate)).toBe(true)
  })
})
