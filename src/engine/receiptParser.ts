import type { Receipt, ReceiptLineItem } from '../types'

// ============================================================
// Receipt Parser
// Parses CSV and free-text receipts into structured Receipt objects.
// All parsing is heuristic — results flagged as low-confidence
// when structure is ambiguous.
// ============================================================

function generateId(): string {
  return 'rcpt-' + Math.random().toString(36).slice(2, 11)
}

/** Parse a price string like "$42.00" or "42.00" into integer cents */
export function parsePriceCents(raw: string): number | null {
  const cleaned = raw.replace(/[$,\s]/g, '')
  const num = parseFloat(cleaned)
  if (isNaN(num) || num < 0) return null
  // Round to nearest cent
  return Math.round(num * 100)
}

/** Parse a date string into ISO 8601 format */
function parseDate(raw: string): string | null {
  // Try MM/DD/YYYY, YYYY-MM-DD, MM-DD-YYYY
  const formats = [
    /^(\d{4})-(\d{2})-(\d{2})$/,       // YYYY-MM-DD
    /^(\d{2})\/(\d{2})\/(\d{4})$/,     // MM/DD/YYYY
    /^(\d{2})-(\d{2})-(\d{4})$/,       // MM-DD-YYYY
  ]

  for (const re of formats) {
    const m = raw.trim().match(re)
    if (m) {
      if (re === formats[0]) return `${m[1]}-${m[2]}-${m[3]}`
      return `${m[3]}-${m[1]}-${m[2]}`
    }
  }

  // Try native Date parsing as fallback
  const d = new Date(raw)
  if (!isNaN(d.getTime())) {
    return d.toISOString().slice(0, 10)
  }
  return null
}

/**
 * Parse CSV receipt format.
 * Supported format per line:
 *   merchant, date, product_name, quantity, unit_price
 * or:
 *   merchant, date, product_name (Nx $price), product_name2 ($price), ...
 */
export function parseCSV(text: string): Receipt[] {
  const receipts: Receipt[] = []
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)

  for (const line of lines) {
    if (line.startsWith('#') || line.startsWith('//')) continue

    const parts = line.split(',').map(p => p.trim())
    if (parts.length < 3) continue

    const merchant = parts[0]
    const rawDate = parts[1]
    const purchaseDate = parseDate(rawDate)
    if (!purchaseDate) continue

    const lineItems: ReceiptLineItem[] = []

    // Try to parse remaining parts as product, qty, price triplets
    if (parts.length >= 5) {
      // Format: merchant, date, product, qty, price
      const productName = parts[2]
      const qty = parseInt(parts[3])
      const priceCents = parsePriceCents(parts[4])
      if (!isNaN(qty) && priceCents !== null) {
        lineItems.push({ productName, quantityPurchased: qty, unitPriceCents: priceCents })
      }
    } else {
      // Parse each remaining part as "ProductName (Nx $price)" or "ProductName ($price)"
      for (const part of parts.slice(2)) {
        const qtyPriceMatch = part.match(/^(.+?)\s+\(?(\d+)x\s+\$?([\d.]+)\)?/)
        const simplePriceMatch = part.match(/^(.+?)\s+\(?\$?([\d.]+)\)?/)

        if (qtyPriceMatch) {
          const productName = qtyPriceMatch[1].trim()
          const qty = parseInt(qtyPriceMatch[2])
          const priceCents = parsePriceCents(qtyPriceMatch[3])
          if (priceCents !== null) {
            lineItems.push({ productName, quantityPurchased: qty, unitPriceCents: priceCents })
          }
        } else if (simplePriceMatch) {
          const productName = simplePriceMatch[1].trim()
          const priceCents = parsePriceCents(simplePriceMatch[2])
          if (priceCents !== null) {
            lineItems.push({ productName, quantityPurchased: 1, unitPriceCents: priceCents })
          }
        }
      }
    }

    if (lineItems.length === 0) continue

    const totalCents = lineItems.reduce((s, i) => s + i.unitPriceCents * i.quantityPurchased, 0)

    receipts.push({
      id: generateId(),
      purchaseDate,
      merchant,
      lineItems,
      totalCents,
      rawInput: line,
      source: 'csv',
      importedAt: new Date().toISOString(),
      isDuplicate: false,
    })
  }

  return receipts
}

/**
 * Parse free-text receipt.
 * Attempts to extract merchant, date, and line items from unstructured text.
 */
export function parseText(text: string): Receipt[] {
  // Split on common separators or treat as a single receipt
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  const lineItems: ReceiptLineItem[] = []
  let merchant = 'Unknown Merchant'
  let purchaseDate: string | null = null

  for (const line of lines) {
    // Check if line looks like a date
    if (!purchaseDate) {
      const dateMatch = line.match(/\b(\d{4}[-/]\d{2}[-/]\d{2}|\d{2}[-/]\d{2}[-/]\d{4})\b/)
      if (dateMatch) {
        purchaseDate = parseDate(dateMatch[1])
      }
    }

    // Check if line looks like a product + price
    const productPriceMatch = line.match(/^(.{3,60}?)\s+\$?([\d]+\.[\d]{2})\s*$/)
    if (productPriceMatch) {
      const productName = productPriceMatch[1].trim()
      const priceCents = parsePriceCents(productPriceMatch[2])
      if (priceCents !== null && priceCents > 0) {
        lineItems.push({ productName, quantityPurchased: 1, unitPriceCents: priceCents })
      }
    }
  }

  // If the first line doesn't look like a product+price, treat as merchant
  if (lines.length > 0 && lineItems.length > 0) {
    const firstLine = lines[0]
    if (!firstLine.match(/\$[\d.]+/)) {
      merchant = firstLine
    }
  }

  if (lineItems.length === 0) return []

  const totalCents = lineItems.reduce((s, i) => s + i.unitPriceCents * i.quantityPurchased, 0)

  return [{
    id: generateId(),
    purchaseDate: purchaseDate ?? new Date().toISOString().slice(0, 10),
    merchant,
    lineItems,
    totalCents,
    rawInput: text,
    source: 'text',
    importedAt: new Date().toISOString(),
    isDuplicate: false,
  }]
}
