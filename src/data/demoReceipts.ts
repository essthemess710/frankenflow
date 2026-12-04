import type { Receipt } from '../types'

// ============================================================
// Fictional Demonstration Receipts
// All merchants and products are entirely fictional.
// ============================================================

export const DEMO_RECEIPTS: Receipt[] = [
  {
    id: 'rcpt-001',
    purchaseDate: '2025-11-15',
    merchant: 'Beauty Boutique Online',
    lineItems: [
      {
        productName: 'GlowForge Radiant Dawn Foundation',
        quantityPurchased: 1,
        unitPriceCents: 4200, // $42
      },
    ],
    totalCents: 4200,
    rawInput: 'Beauty Boutique Online, 2025-11-15, GlowForge Radiant Dawn Foundation, 1, $42.00',
    source: 'csv',
    importedAt: '2025-12-03T12:00:00Z',
    isDuplicate: false,
  },
  
  {
    id: 'rcpt-002',
    purchaseDate: '2025-11-20',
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
    rawInput: 'QuickMart Grocery, 2025-11-20, PulseBrew Dark Thunder Espresso Beans (2x $15.99), Organic Almond Milk ($5.49)',
    source: 'text',
    importedAt: '2025-12-03T12:05:00Z',
    isDuplicate: false,
  },
  
  {
    id: 'rcpt-003',
    purchaseDate: '2025-10-05',
    merchant: 'TechWorld Electronics',
    lineItems: [
      {
        productName: 'TechWave ProSync Wireless Earbuds',
        quantityPurchased: 1,
        unitPriceCents: 8999, // $89.99
      },
    ],
    totalCents: 8999,
    rawInput: 'TechWorld Electronics, 2025-10-05, TechWave ProSync Wireless Earbuds, $89.99',
    source: 'manual',
    importedAt: '2025-12-03T12:10:00Z',
    isDuplicate: false,
  },
  
  {
    id: 'rcpt-004',
    purchaseDate: '2025-11-28',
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
    rawInput: 'Health & Wellness Emporium, 2025-11-28, GreenLeaf SuperGreens Daily Powder ($39.95), Vitamin D3 Supplement ($12.99)',
    source: 'csv',
    importedAt: '2025-12-03T12:15:00Z',
    isDuplicate: false,
  },
  
  {
    id: 'rcpt-005',
    purchaseDate: '2025-11-10',
    merchant: 'UrbanThreads Flagship Store',
    lineItems: [
      {
        productName: 'UrbanThreads CloudWalk Sneakers',
        quantityPurchased: 1,
        unitPriceCents: 12500, // $125
      },
    ],
    totalCents: 12500,
    rawInput: 'UrbanThreads Flagship Store, 2025-11-10, CloudWalk Sneakers, $125.00',
    source: 'text',
    importedAt: '2025-12-03T12:20:00Z',
    isDuplicate: false,
  },
  
  {
    id: 'rcpt-006',
    purchaseDate: '2025-12-01',
    merchant: 'FreshMart Supermarket',
    lineItems: [
      {
        productName: 'FreshBite Protein Crunch Bars Mixed Pack',
        quantityPurchased: 3,
        unitPriceCents: 899, // $8.99 per pack
      },
    ],
    totalCents: 2697, // 8.99 * 3
    rawInput: 'FreshMart Supermarket, 2025-12-01, FreshBite Protein Crunch Bars Mixed Pack, 3x $8.99',
    source: 'csv',
    importedAt: '2025-12-03T12:25:00Z',
    isDuplicate: false,
  },
  
  {
    id: 'rcpt-007',
    purchaseDate: '2025-11-18',
    merchant: 'AquaPure Direct',
    lineItems: [
      {
        productName: 'AquaPure HydroElite Water Filter Pitcher',
        quantityPurchased: 1,
        unitPriceCents: 4499, // $44.99
      },
    ],
    totalCents: 4499,
    rawInput: 'AquaPure Direct, 2025-11-18, HydroElite Water Filter Pitcher, $44.99',
    source: 'manual',
    importedAt: '2025-12-03T12:30:00Z',
    isDuplicate: false,
  },
  
  {
    id: 'rcpt-008',
    purchaseDate: '2025-11-25',
    merchant: 'GlowSkin Beauty Supply',
    lineItems: [
      {
        productName: 'LunaGlow Midnight Repair Serum',
        quantityPurchased: 1,
        unitPriceCents: 5800, // $58
      },
    ],
    totalCents: 5800,
    rawInput: 'GlowSkin Beauty Supply, 2025-11-25, LunaGlow Midnight Repair Serum, $58.00',
    source: 'text',
    importedAt: '2025-12-03T12:35:00Z',
    isDuplicate: false,
  },
  
  {
    id: 'rcpt-009',
    purchaseDate: '2025-10-20',
    merchant: 'GymRat Nutrition',
    lineItems: [
      {
        productName: 'PeakPerformance EnduroFuel Pre-Workout',
        quantityPurchased: 2,
        unitPriceCents: 3295, // $32.95
      },
    ],
    totalCents: 6590, // 32.95 * 2
    rawInput: 'GymRat Nutrition, 2025-10-20, PeakPerformance EnduroFuel Pre-Workout, 2x $32.95',
    source: 'csv',
    importedAt: '2025-12-03T12:40:00Z',
    isDuplicate: false,
  },
  
  {
    id: 'rcpt-010',
    purchaseDate: '2025-11-30',
    merchant: 'VoltCharge Official Store',
    lineItems: [
      {
        productName: 'VoltCharge TurboMax Portable Charger 20000mAh',
        quantityPurchased: 1,
        unitPriceCents: 5999, // $59.99
      },
    ],
    totalCents: 5999,
    rawInput: 'VoltCharge Official Store, 2025-11-30, TurboMax Portable Charger 20000mAh, $59.99',
    source: 'manual',
    importedAt: '2025-12-03T12:45:00Z',
    isDuplicate: false,
  },
]
