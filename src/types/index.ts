// ============================================================
// FrankenFlow Core Types
// All financial values are integer cents unless otherwise noted.
// ============================================================

// ── Identity ─────────────────────────────────────────────────

export type CreatorId = string   // uuid
export type CampaignId = string  // uuid
export type ReceiptId = string   // uuid
export type OpportunityId = string // uuid

// ── Receipts ─────────────────────────────────────────────────

export type ReceiptLineItem = {
  productName: string
  quantityPurchased: number
  unitPriceCents: number    // integer cents
}

export type Receipt = {
  id: ReceiptId
  purchaseDate: string         // ISO 8601 date
  merchant: string
  lineItems: ReceiptLineItem[]
  totalCents: number           // integer cents, sum of line items * qty
  rawInput: string             // original text/CSV
  source: 'csv' | 'text' | 'manual'
  importedAt: string           // ISO 8601 datetime
  isDuplicate: boolean
  duplicateOfId?: ReceiptId
}

// ── Products ─────────────────────────────────────────────────

export type ProductMatch = {
  receiptId: ReceiptId
  productName: string          // as it appeared on receipt
  normalizedName: string       // matched canonical name
  brand: string
  confidence: 'exact' | 'high' | 'medium' | 'low' | 'unmatched'
}

// ── Media Assets ─────────────────────────────────────────────

export type MediaType = 'short_video' | 'long_video' | 'photo' | 'blog_post' | 'social_post'

export type MediaAsset = {
  id: string
  title: string
  type: MediaType
  platform: string             // e.g. "Instagram", "YouTube", "Blog"
  publishedAt?: string         // ISO date, undefined = unpublished
  durationMinutes?: number     // for video types
  status: 'draft' | 'published'
}

// ── Opportunity DNA ──────────────────────────────────────────
// Evidence-derived signals that determine eligibility.

export type OpportunityDNA = {
  hasPurchaseEvidence: boolean          // receipt found
  purchaseDate?: string                 // ISO date from receipt
  purchaseCostCents?: number            // what creator paid
  hasOwnedProduct: boolean              // purchase confirmed
  hasPublishedContent: boolean          // existing content on platform
  selfReportedUsageExperience?: string  // creator-entered, unverified
  eligibilityVerified: 'yes' | 'no' | 'unknown'
  verificationNotes: string
}

// ── Campaigns ────────────────────────────────────────────────

export type RequiredEvidence = 'purchase_receipt' | 'published_content' | 'product_ownership_attestation'

export type ContentTask = {
  type: MediaType
  platform: string
  durationMinutes: number    // estimated production time
  deliverables: string       // human-readable description
}

export type Campaign = {
  id: CampaignId
  brand: string
  productName: string
  normalizedProductKey: string  // for matching
  headline: string
  description: string
  
  // Eligibility
  requiredEvidence: RequiredEvidence[]
  expiresAt: string              // ISO date
  maxSubmissionsPerCreator: number
  
  // Economics
  estimatedCompensationCents: number  // integer cents
  compensationType: 'flat_fee' | 'product_credit' | 'revenue_share_estimate'
  compensationNotes: string
  
  // Work
  contentTasks: ContentTask[]
  estimatedTotalMinutes: number  // sum of contentTask durations + overhead
  
  // Conflicts
  exclusivityTags: string[]      // e.g. ["coffee_brand", "energy_drink"]
  
  // Status
  isActive: boolean
  isDemoData: boolean
}

// ── Opportunities ────────────────────────────────────────────

export type EligibilityResult = {
  eligible: boolean
  reasons: string[]      // human-readable, one per check
  warnings: string[]     // uncertain conditions
  blockers: string[]     // hard disqualifiers
}

export type Opportunity = {
  id: OpportunityId
  campaign: Campaign
  dna: OpportunityDNA
  eligibility: EligibilityResult
  
  // Optimization
  netValueCents: number          // compensationCents - incrementalCostCents
  incrementalCostCents: number   // production costs not already owned
  estimatedMinutes: number       // from campaign
  
  // Selection
  selected: boolean
  selectionReason?: string       // why the optimizer chose or skipped this
  
  // Approval workflow
  contentDraft?: string          // creator-written content
  approvedAt?: string            // ISO datetime
  approvedBy?: string            // "human" always
  exportedAt?: string            // ISO datetime, set at export time
  contentEditedAfterApproval: boolean
}

// ── Optimization ─────────────────────────────────────────────

export type OptimizationInput = {
  opportunities: Opportunity[]
  availableMinutes: number
}

export type OptimizationResult = {
  selected: OpportunityId[]
  deferred: Array<{ id: OpportunityId; reason: string }>
  totalMinutes: number
  totalEstimatedCents: number
  algorithmVersion: string
  computedAt: string              // ISO datetime
}

// ── App State ────────────────────────────────────────────────

export type AppTab = 'galaxy' | 'dashboard' | 'receipts' | 'campaigns' | 'opportunities' | 'export'
