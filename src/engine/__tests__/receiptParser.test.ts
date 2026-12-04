import { describe, it, expect } from 'vitest'
import { parseCSV, parseText, parsePriceCents } from '../receiptParser'

describe('parsePriceCents', () => {
  it('parses dollar string to integer cents', () => {
    expect(parsePriceCents('$42.00')).toBe(4200)
    expect(parsePriceCents('15.99')).toBe(1599)
    expect(parsePriceCents('$0.50')).toBe(50)
  })

  it('rounds to nearest cent', () => {
    // Avoids floating point issues
    expect(parsePriceCents('10.001')).toBe(1000)
    expect(parsePriceCents('10.009')).toBe(1001)
  })

  it('returns null for invalid input', () => {
    expect(parsePriceCents('abc')).toBeNull()
    expect(parsePriceCents('')).toBeNull()
    expect(parsePriceCents('-5')).toBeNull()
  })
})

describe('parseCSV', () => {
  it('parses a valid 5-column CSV line', () => {
    const result = parseCSV('QuickMart, 2025-11-20, Coffee Beans, 2, $15.99')
    expect(result).toHaveLength(1)
    expect(result[0].merchant).toBe('QuickMart')
    expect(result[0].purchaseDate).toBe('2025-11-20')
    expect(result[0].lineItems[0].quantityPurchased).toBe(2)
    expect(result[0].lineItems[0].unitPriceCents).toBe(1599)
    expect(result[0].totalCents).toBe(3198) // 15.99 * 2
  })

  it('skips comment lines', () => {
    const result = parseCSV('# header\nStore, 2025-11-01, Item, 1, $10.00')
    expect(result).toHaveLength(1)
  })

  it('handles multiple lines', () => {
    const csv = [
      'Store A, 2025-11-01, Widget, 1, $5.00',
      'Store B, 2025-11-02, Gadget, 3, $2.00',
    ].join('\n')
    const result = parseCSV(csv)
    expect(result).toHaveLength(2)
    expect(result[1].totalCents).toBe(600) // 2.00 * 3
  })

  it('returns empty array for invalid input', () => {
    expect(parseCSV('not a valid csv')).toHaveLength(0)
    expect(parseCSV('')).toHaveLength(0)
  })
})

describe('parseText', () => {
  it('parses a simple line-item text receipt', () => {
    const text = [
      'GlowSkin Beauty Supply',
      '2025-11-25',
      'LunaGlow Midnight Repair Serum $58.00',
    ].join('\n')
    const result = parseText(text)
    expect(result).toHaveLength(1)
    expect(result[0].merchant).toBe('GlowSkin Beauty Supply')
    expect(result[0].purchaseDate).toBe('2025-11-25')
    expect(result[0].lineItems[0].unitPriceCents).toBe(5800)
  })
})
