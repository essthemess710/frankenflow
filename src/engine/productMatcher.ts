import type { Receipt, ProductMatch } from '../types'

// ============================================================
// Product Matcher
// Normalizes receipt line item names and matches them against
// campaign product keys. Uses token-based fuzzy matching.
// ============================================================

/** Normalize a product name to lowercase tokens, removing stop words */
function tokenize(name: string): string[] {
  const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'with', 'for', 'of', 'in', 'by'])
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1 && !stopWords.has(t))
}

/** Jaccard similarity between two token sets */
function jaccardSimilarity(a: string[], b: string[]): number {
  const setA = new Set(a)
  const setB = new Set(b)
  const intersection = [...setA].filter(t => setB.has(t)).length
  const union = new Set([...setA, ...setB]).size
  return union === 0 ? 0 : intersection / union
}

export type MatchTarget = {
  normalizedProductKey: string
  productName: string
  brand: string
}

/**
 * Match a receipt line item product name against a list of campaign targets.
 * Returns the best match above threshold, or unmatched.
 */
export function matchProduct(
  receiptProductName: string,
  targets: MatchTarget[]
): ProductMatch {
  const inputTokens = tokenize(receiptProductName)

  let bestScore = 0
  let bestTarget: MatchTarget | null = null

  for (const target of targets) {
    const targetTokens = tokenize(target.productName + ' ' + target.brand)
    const score = jaccardSimilarity(inputTokens, targetTokens)
    if (score > bestScore) {
      bestScore = score
      bestTarget = target
    }
  }

  let confidence: ProductMatch['confidence']
  if (!bestTarget || bestScore < 0.15) {
    confidence = 'unmatched'
  } else if (bestScore >= 0.6) {
    confidence = 'exact'
  } else if (bestScore >= 0.4) {
    confidence = 'high'
  } else if (bestScore >= 0.25) {
    confidence = 'medium'
  } else {
    confidence = 'low'
  }

  return {
    receiptId: '', // caller fills this
    productName: receiptProductName,
    normalizedName: bestTarget?.productName ?? receiptProductName,
    brand: bestTarget?.brand ?? 'Unknown',
    confidence,
  }
}

/** Extract all product matches from all receipts against a set of campaign targets */
export function matchReceiptsToTargets(
  receipts: Receipt[],
  targets: MatchTarget[]
): Map<string, ProductMatch[]> {
  const result = new Map<string, ProductMatch[]>()

  for (const receipt of receipts) {
    const matches: ProductMatch[] = []
    for (const item of receipt.lineItems) {
      const match = matchProduct(item.productName, targets)
      match.receiptId = receipt.id
      matches.push(match)
    }
    result.set(receipt.id, matches)
  }

  return result
}
