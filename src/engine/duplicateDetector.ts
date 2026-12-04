import type { Receipt } from '../types'

// ============================================================
// Duplicate Receipt Detector
// Prevents double-counting purchases / revenue attribution.
// A duplicate is defined as: same merchant, same date, same
// total. If line items also match, it is a near-certain dupe.
// ============================================================

type DuplicateResult = {
  isDuplicate: boolean
  duplicateOfId?: string
  confidence: 'certain' | 'probable' | 'possible' | 'none'
  reason?: string
}

function normalizeString(s: string): string {
  return s.toLowerCase().trim().replace(/\s+/g, ' ')
}

export function detectDuplicates(receipts: Receipt[]): Receipt[] {
  // Build a map keyed by (merchant, date, totalCents)
  const seen = new Map<string, string>() // key -> receiptId
  const results: Receipt[] = []

  for (const receipt of receipts) {
    const key = [
      normalizeString(receipt.merchant),
      receipt.purchaseDate,
      receipt.totalCents.toString(),
    ].join('||')

    const existingId = seen.get(key)

    if (existingId) {
      results.push({
        ...receipt,
        isDuplicate: true,
        duplicateOfId: existingId,
      })
    } else {
      seen.set(key, receipt.id)
      results.push({ ...receipt, isDuplicate: false, duplicateOfId: undefined })
    }
  }

  return results
}

export function getDuplicateResult(
  receipt: Receipt,
  allReceipts: Receipt[]
): DuplicateResult {
  if (!receipt.isDuplicate) {
    return { isDuplicate: false, confidence: 'none' }
  }

  const original = allReceipts.find(r => r.id === receipt.duplicateOfId)
  if (!original) {
    return { isDuplicate: true, confidence: 'possible', reason: 'Matching key found but original not in set' }
  }

  // Check if line items also match (near-certain)
  const lineItemMatch =
    receipt.lineItems.length === original.lineItems.length &&
    receipt.lineItems.every((item, i) =>
      normalizeString(item.productName) === normalizeString(original.lineItems[i]?.productName ?? '') &&
      item.quantityPurchased === original.lineItems[i]?.quantityPurchased
    )

  return {
    isDuplicate: true,
    duplicateOfId: original.id,
    confidence: lineItemMatch ? 'certain' : 'probable',
    reason: lineItemMatch
      ? 'Same merchant, date, total, and line items'
      : 'Same merchant, date, and total',
  }
}
