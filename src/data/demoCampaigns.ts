import type { Campaign } from '../types'

// ============================================================
// Fictional Demonstration Campaigns
// All brands, products, and campaigns are entirely fictional.
// Dates are generated relative to current date for demonstration.
// ============================================================

/** Generate dates relative to today for demo campaigns */
function getFutureDateString(daysFromNow: number): string {
  const d = new Date()
  d.setDate(d.getDate() + daysFromNow)
  return d.toISOString().slice(0, 10)
}

export const DEMO_CAMPAIGNS: Campaign[] = [
  {
    id: 'camp-001',
    brand: 'GlowForge Cosmetics',
    productName: 'Radiant Dawn Foundation',
    normalizedProductKey: 'glowforge_radiant_dawn_foundation',
    headline: 'Show your morning glow routine',
    description: 'Create a 60-second reel showing your morning makeup routine featuring Radiant Dawn Foundation.',
    requiredEvidence: ['purchase_receipt', 'published_content'],
    expiresAt: getFutureDateString(42),
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 15000, // $150
    compensationType: 'flat_fee',
    compensationNotes: 'Paid within 30 days of approval',
    contentTasks: [
      {
        type: 'short_video',
        platform: 'Instagram Reels',
        durationMinutes: 90,
        deliverables: '60-second reel, natural lighting, product visible'
      }
    ],
    estimatedTotalMinutes: 90,
    exclusivityTags: ['foundation', 'complexion'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-002',
    brand: 'PulseBrew Coffee',
    productName: 'Dark Thunder Espresso Beans',
    normalizedProductKey: 'pulsebrew_dark_thunder_espresso',
    headline: 'Your perfect morning brew',
    description: 'Share a photo of your morning coffee ritual using Dark Thunder beans.',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: getFutureDateString(59),
    maxSubmissionsPerCreator: 2,
    estimatedCompensationCents: 5000, // $50
    compensationType: 'product_credit',
    compensationNotes: 'Store credit redeemable on PulseBrew.com',
    contentTasks: [
      {
        type: 'photo',
        platform: 'Instagram Feed',
        durationMinutes: 30,
        deliverables: 'High-quality photo, product visible, caption with #PulseBrewMorning'
      }
    ],
    estimatedTotalMinutes: 30,
    exclusivityTags: ['coffee_brand'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-003',
    brand: 'TechWave',
    productName: 'ProSync Wireless Earbuds',
    normalizedProductKey: 'techwave_prosync_wireless_earbuds',
    headline: 'Workout with crystal clear audio',
    description: 'Create a TikTok showing your workout routine while wearing ProSync earbuds.',
    requiredEvidence: ['purchase_receipt', 'product_ownership_attestation'],
    expiresAt: getFutureDateString(17),
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 20000, // $200
    compensationType: 'flat_fee',
    compensationNotes: 'Payment via PayPal within 14 days',
    contentTasks: [
      {
        type: 'short_video',
        platform: 'TikTok',
        durationMinutes: 120,
        deliverables: '30-60 second video, earbuds visible, audio quality emphasized'
      }
    ],
    estimatedTotalMinutes: 120,
    exclusivityTags: ['wireless_earbuds', 'audio_tech'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-004',
    brand: 'GreenLeaf Organics',
    productName: 'SuperGreens Daily Powder',
    normalizedProductKey: 'greenleaf_supergreens_daily_powder',
    headline: 'Morning wellness routine',
    description: 'Blog post or Instagram carousel about incorporating SuperGreens into your daily routine.',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: getFutureDateString(87),
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 7500, // $75
    compensationType: 'flat_fee',
    compensationNotes: 'Plus 20% discount code for followers',
    contentTasks: [
      {
        type: 'blog_post',
        platform: 'Personal Blog or Instagram',
        durationMinutes: 180,
        deliverables: '500-word blog post or 5-slide carousel with personal experience'
      }
    ],
    estimatedTotalMinutes: 180,
    exclusivityTags: ['wellness_supplement'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-005',
    brand: 'UrbanThreads',
    productName: 'CloudWalk Sneakers',
    normalizedProductKey: 'urbanthreads_cloudwalk_sneakers',
    headline: 'Street style feature',
    description: 'Create an outfit-of-the-day post featuring CloudWalk Sneakers.',
    requiredEvidence: ['purchase_receipt', 'published_content'],
    expiresAt: getFutureDateString(23),
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 10000, // $100
    compensationType: 'product_credit',
    compensationNotes: 'Full product cost reimbursed as store credit',
    contentTasks: [
      {
        type: 'photo',
        platform: 'Instagram or Pinterest',
        durationMinutes: 60,
        deliverables: 'Full outfit photo, sneakers prominently featured, styling tips in caption'
      }
    ],
    estimatedTotalMinutes: 60,
    exclusivityTags: ['footwear_brand'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-006',
    brand: 'FreshBite Snacks',
    productName: 'Protein Crunch Bars Mixed Pack',
    normalizedProductKey: 'freshbite_protein_crunch_bars',
    headline: 'Healthy snacking on the go',
    description: 'Short video showing your favorite FreshBite bar flavor and when you eat it.',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: getFutureDateString(37),
    maxSubmissionsPerCreator: 3,
    estimatedCompensationCents: 3500, // $35
    compensationType: 'flat_fee',
    compensationNotes: 'Per approved submission',
    contentTasks: [
      {
        type: 'short_video',
        platform: 'TikTok or Instagram Reels',
        durationMinutes: 45,
        deliverables: '15-30 second clip, product clearly visible'
      }
    ],
    estimatedTotalMinutes: 45,
    exclusivityTags: ['protein_snack'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-007',
    brand: 'AquaPure',
    productName: 'HydroElite Water Filter Pitcher',
    normalizedProductKey: 'aquapure_hydroelite_pitcher',
    headline: 'Clean water commitment',
    description: 'YouTube Short or Reel explaining why you switched to filtered water.',
    requiredEvidence: ['purchase_receipt', 'product_ownership_attestation'],
    expiresAt: getFutureDateString(28),
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 12000, // $120
    compensationType: 'flat_fee',
    compensationNotes: 'Plus replacement filter pack',
    contentTasks: [
      {
        type: 'short_video',
        platform: 'YouTube Shorts',
        durationMinutes: 75,
        deliverables: '60-second educational Short, product demonstration'
      }
    ],
    estimatedTotalMinutes: 75,
    exclusivityTags: ['water_filter'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-008',
    brand: 'LunaGlow Skincare',
    productName: 'Midnight Repair Serum',
    normalizedProductKey: 'lunaglow_midnight_repair_serum',
    headline: 'Nighttime skincare routine',
    description: 'Create a relaxing nighttime skincare video featuring the Midnight Repair Serum.',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: getFutureDateString(73),
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 18000, // $180
    compensationType: 'flat_fee',
    compensationNotes: 'Payment NET-15 after approval',
    contentTasks: [
      {
        type: 'short_video',
        platform: 'Instagram Reels or TikTok',
        durationMinutes: 100,
        deliverables: '60-90 second calming nighttime routine video'
      }
    ],
    estimatedTotalMinutes: 100,
    exclusivityTags: ['skincare_serum', 'nighttime_skincare'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-009',
    brand: 'PeakPerformance Nutrition',
    productName: 'EnduroFuel Pre-Workout',
    normalizedProductKey: 'peakperformance_endurofuel_preworkout',
    headline: 'Pre-gym energy boost',
    description: 'Show your pre-workout ritual with EnduroFuel.',
    requiredEvidence: ['purchase_receipt', 'published_content'],
    expiresAt: getFutureDateString(-3), // EXPIRED (testing)
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 9000, // $90
    compensationType: 'product_credit',
    compensationNotes: 'Redeemable on full product line',
    contentTasks: [
      {
        type: 'short_video',
        platform: 'TikTok',
        durationMinutes: 50,
        deliverables: '30-second video, product prep and gym energy'
      }
    ],
    estimatedTotalMinutes: 50,
    exclusivityTags: ['preworkout_supplement'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-010',
    brand: 'HomeHaven Decor',
    productName: 'Serenity Scented Candle Collection',
    normalizedProductKey: 'homehaven_serenity_candle_collection',
    headline: 'Cozy home vibes',
    description: 'Share a photo or carousel of your favorite HomeHaven candle creating ambiance.',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: getFutureDateString(85),
    maxSubmissionsPerCreator: 2,
    estimatedCompensationCents: 4000, // $40
    compensationType: 'product_credit',
    compensationNotes: 'Per submission, stackable credits',
    contentTasks: [
      {
        type: 'photo',
        platform: 'Instagram',
        durationMinutes: 40,
        deliverables: 'Aesthetic photo with candle lit, cozy setting'
      }
    ],
    estimatedTotalMinutes: 40,
    exclusivityTags: ['home_fragrance'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-011',
    brand: 'VoltCharge',
    productName: 'TurboMax Portable Charger 20000mAh',
    normalizedProductKey: 'voltcharge_turbomax_portable_charger',
    headline: 'Never run out of battery',
    description: 'Create a TikTok or Reel showing how the TurboMax keeps you powered on the go.',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: getFutureDateString(15),
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 11000, // $110
    compensationType: 'flat_fee',
    compensationNotes: 'Payment within 21 days',
    contentTasks: [
      {
        type: 'short_video',
        platform: 'TikTok or Instagram Reels',
        durationMinutes: 65,
        deliverables: '30-45 second demo, charging in action'
      }
    ],
    estimatedTotalMinutes: 65,
    exclusivityTags: ['portable_charger'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-012',
    brand: 'PureEssence',
    productName: 'Lavender Dreams Essential Oil',
    normalizedProductKey: 'pureessence_lavender_dreams_oil',
    headline: 'Relaxation and self-care',
    description: 'Blog post or Instagram post about how you use essential oils in your wellness routine.',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: getFutureDateString(101),
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 6000, // $60
    compensationType: 'product_credit',
    compensationNotes: 'Plus affiliate code for 15% follower discount',
    contentTasks: [
      {
        type: 'social_post',
        platform: 'Instagram or Blog',
        durationMinutes: 90,
        deliverables: 'Authentic post about personal use and benefits'
      }
    ],
    estimatedTotalMinutes: 90,
    exclusivityTags: ['essential_oil'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-013',
    brand: 'FitStride',
    productName: 'Marathon Pro Running Shoes',
    normalizedProductKey: 'fitstride_marathon_pro_shoes',
    headline: 'Run your personal best',
    description: 'Create a YouTube video or long-form Instagram content reviewing the Marathon Pro after a real run.',
    requiredEvidence: ['purchase_receipt', 'published_content', 'product_ownership_attestation'],
    expiresAt: getFutureDateString(78),
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 25000, // $250
    compensationType: 'flat_fee',
    compensationNotes: 'Requires at least 3 runs with the shoes documented',
    contentTasks: [
      {
        type: 'long_video',
        platform: 'YouTube',
        durationMinutes: 240,
        deliverables: '5-10 minute review video, on-foot footage, honest assessment'
      }
    ],
    estimatedTotalMinutes: 240,
    exclusivityTags: ['running_shoes', 'athletic_footwear'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-014',
    brand: 'BrightSpark Learning',
    productName: 'CodeCraft Kids Programming Kit',
    normalizedProductKey: 'brightspark_codecraft_kids_kit',
    headline: 'Learning to code made fun',
    description: 'Share a video of your child (or yourself) using the CodeCraft kit and their reaction.',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: getFutureDateString(-8), // EXPIRED (testing)
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 8000, // $80
    compensationType: 'flat_fee',
    compensationNotes: 'Child privacy must be respected',
    contentTasks: [
      {
        type: 'short_video',
        platform: 'TikTok or Instagram Reels',
        durationMinutes: 80,
        deliverables: '45-60 second video, kit in action, genuine reactions'
      }
    ],
    estimatedTotalMinutes: 80,
    exclusivityTags: ['educational_toy'],
    isActive: true,
    isDemoData: true,
  },
  
  {
    id: 'camp-015',
    brand: 'ZenBreath Wellness',
    productName: 'MindfulMoment Meditation Cushion',
    normalizedProductKey: 'zenbreath_mindfulmoment_cushion',
    headline: 'Daily meditation practice',
    description: 'Create content showing your meditation space and how the MindfulMoment cushion enhances your practice.',
    requiredEvidence: ['purchase_receipt'],
    expiresAt: getFutureDateString(87), // Active but no receipt (ineligible by design)
    maxSubmissionsPerCreator: 1,
    estimatedCompensationCents: 7000, // $70
    compensationType: 'product_credit',
    compensationNotes: 'Full product cost reimbursed',
    contentTasks: [
      {
        type: 'photo',
        platform: 'Instagram or Pinterest',
        durationMinutes: 50,
        deliverables: 'Calming aesthetic photo of meditation space with cushion'
      }
    ],
    estimatedTotalMinutes: 50,
    exclusivityTags: ['meditation_accessory'],
    isActive: true,
    isDemoData: true,
  },
]
