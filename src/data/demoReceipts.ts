import type { Receipt } from '../types'

// ============================================================
// Fictional Demonstration Receipts
// All merchants and products are entirely fictional.
// Dates are generated relative to current date for demonstration.
// ============================================================

/** Generate a date string N days before today */
function getPastDateString(daysAgo: number): string {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d.toISOString().slice(0, 10)
}

/** Generate an ISO timestamp N days before today */
function getPastISOString(daysAgo: number): string {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d.toISOString()
}

export const DEMO_RECEIPTS: Receipt[] = [
  {
    id: 'rcpt-001',
    purchaseDate: getPastDateString(19),
    merchant: 'Beauty Boutique Online',
    lineItems: [
      {
        productName: 'GlowForge Radiant Dawn Foundation',
        quantityPurchased: 1,
        unitPriceCents: 4200, // $42
      },
    ],
    totalCents: 4200,
    rawInput: `Beauty Boutique Online, ${getPastDateString(19)}, GlowForge Radiant Dawn Foundation, 1, $42.00`,
    source: 'csv',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },

  {
    id: 'rcpt-002',
    purchaseDate: getPastDateString(14),
    merchant: 'QuickMart Grocery',
    lineItems: [
      {
        productName: 'PulseBrew Dark Thunder Espresso Beans',
        quantityPurchased: 2,
        unitPriceCents: 1599, // $15.99
      },
      {
        productName: 'Organic Almond Milk',
        quantityPurchased: 1,
        unitPriceCents: 549,
      },
    ],
    totalCents: 3747, // 15.99*2 + 5.49
    rawInput: `QuickMart Grocery, ${getPastDateString(14)}, PulseBrew Dark Thunder Espresso Beans (2x $15.99), Organic Almond Milk ($5.49)`,
    source: 'text',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },

  {
    id: 'rcpt-003',
    purchaseDate: getPastDateString(60),
    merchant: 'TechWorld Electronics',
    lineItems: [
      {
        productName: 'TechWave ProSync Wireless Earbuds',
        quantityPurchased: 1,
        unitPriceCents: 8999, // $89.99
      },
    ],
    totalCents: 8999,
    rawInput: `TechWorld Electronics, ${getPastDateString(60)}, TechWave ProSync Wireless Earbuds, $89.99`,
    source: 'manual',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },

  {
    id: 'rcpt-004',
    purchaseDate: getPastDateString(6),
    merchant: 'Health & Wellness Emporium',
    lineItems: [
      {
        productName: 'GreenLeaf SuperGreens Daily Powder',
        quantityPurchased: 1,
        unitPriceCents: 3995, // $39.95
      },
      {
        productName: 'Vitamin D3 Supplement',
        quantityPurchased: 1,
        unitPriceCents: 1299,
      },
    ],
    totalCents: 5294,
    rawInput: `Health & Wellness Emporium, ${getPastDateString(6)}, GreenLeaf SuperGreens Daily Powder ($39.95), Vitamin D3 Supplement ($12.99)`,
    source: 'csv',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },

  {
    id: 'rcpt-005',
    purchaseDate: getPastDateString(24),
    merchant: 'UrbanThreads Flagship Store',
    lineItems: [
      {
        productName: 'UrbanThreads CloudWalk Sneakers',
        quantityPurchased: 1,
        unitPriceCents: 12500, // $125
      },
    ],
    totalCents: 12500,
    rawInput: `UrbanThreads Flagship Store, ${getPastDateString(24)}, CloudWalk Sneakers, $125.00`,
    source: 'text',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },

  {
    id: 'rcpt-006',
    purchaseDate: getPastDateString(3),
    merchant: 'FreshMart Supermarket',
    lineItems: [
      {
        productName: 'FreshBite Protein Crunch Bars Mixed Pack',
        quantityPurchased: 3,
        unitPriceCents: 899, // $8.99 per pack
      },
    ],
    totalCents: 2697, // 8.99 * 3
    rawInput: `FreshMart Supermarket, ${getPastDateString(3)}, FreshBite Protein Crunch Bars Mixed Pack, 3x $8.99`,
    source: 'csv',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },

  {
    id: 'rcpt-007',
    purchaseDate: getPastDateString(16),
    merchant: 'AquaPure Direct',
    lineItems: [
      {
        productName: 'AquaPure HydroElite Water Filter Pitcher',
        quantityPurchased: 1,
        unitPriceCents: 4499, // $44.99
      },
    ],
    totalCents: 4499,
    rawInput: `AquaPure Direct, ${getPastDateString(16)}, HydroElite Water Filter Pitcher, $44.99`,
    source: 'manual',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },

  {
    id: 'rcpt-008',
    purchaseDate: getPastDateString(9),
    merchant: 'GlowSkin Beauty Supply',
    lineItems: [
      {
        productName: 'LunaGlow Midnight Repair Serum',
        quantityPurchased: 1,
        unitPriceCents: 5800, // $58
      },
    ],
    totalCents: 5800,
    rawInput: `GlowSkin Beauty Supply, ${getPastDateString(9)}, LunaGlow Midnight Repair Serum, $58.00`,
    source: 'text',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },

  {
    id: 'rcpt-009',
    purchaseDate: getPastDateString(45),
    merchant: 'GymRat Nutrition',
    lineItems: [
      {
        productName: 'PeakPerformance EnduroFuel Pre-Workout',
        quantityPurchased: 2,
        unitPriceCents: 3295, // $32.95
      },
    ],
    totalCents: 6590, // 32.95 * 2
    rawInput: `GymRat Nutrition, ${getPastDateString(45)}, PeakPerformance EnduroFuel Pre-Workout, 2x $32.95`,
    source: 'csv',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },

  {
    id: 'rcpt-010',
    purchaseDate: getPastDateString(4),
    merchant: 'VoltCharge Official Store',
    lineItems: [
      {
        productName: 'VoltCharge TurboMax Portable Charger 20000mAh',
        quantityPurchased: 1,
        unitPriceCents: 5999, // $59.99
      },
    ],
    totalCents: 5999,
    rawInput: `VoltCharge Official Store, ${getPastDateString(4)}, TurboMax Portable Charger 20000mAh, $59.99`,
    source: 'manual',
    importedAt: getPastISOString(1),
    isDuplicate: false,
  },
]
