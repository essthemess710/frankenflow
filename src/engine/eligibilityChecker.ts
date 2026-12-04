import type { Campaign, Receipt, MediaAsset, OpportunityDNA, EligibilityResult } from '../types'
import type { ProductMatch } from '../types'

// ============================================================
// Eligibility Checker
// Deterministic rules engine. Unknown = unverified, never faked.
// A purchase does NOT prove usage or satisfaction.
// ============================================================

/** Build Opportunity DNA from available evidence */
export function buildDNA(
  campaign: Campaign,
  receipts: Receipt[],
  productMatches: ProductMatch[],
  mediaAssets: MediaAsset[]
): OpportunityDNA {
  // Find matching receipt for this campaign's product
  const matchingMatch = productMatches.find(
    m =>
      m.confidence !== 'unmatched' &&
      m.confidence !== 'low' &&
      receipts.find(r => r.id === m.receiptId && !r.isDuplicate)
  )

  const matchingReceipt = matchingMatch
    ? receipts.find(r => r.id === matchingMatch.receiptId && !r.isDuplicate)
    : undefined

  // Find relevant line item cost
  let purchaseCostCents: number | undefined
  if (matchingReceipt && matchingMatch) {
    const lineItem = matchingReceipt.lineItems.find(
      l => l.productName === matchingMatch.productName
    )
    if (lineItem) {
      purchaseCostCents = lineItem.unitPriceCents * lineItem.quantityPurchased
    }
  }

  // Check if published content exists on a required platform
  const hasPublishedContent = mediaAssets.some(
    asset =>
      asset.status === 'published' &&
      campaign.contentTasks.some(task => task.platform.toLowerCase().includes(asset.platform.toLowerCase()))
  )

  return {
    hasPurchaseEvidence: !!matchingReceipt,
    purchaseDate: matchingReceipt?.purchaseDate,
    purchaseCostCents,
    hasOwnedProduct: !!matchingReceipt,
    hasPublishedContent,
    // Usage experience is NEVER assumed — only shown if creator explicitly provided it
    selfReportedUsageExperience: undefined,
    eligibilityVerified: matchingReceipt ? 'unknown' : 'no',
    verificationNotes:
      matchingReceipt
        ? 'Receipt found. Purchase confirmed. Product experience is NOT verified — a purchase does not prove usage or satisfaction.'
        : 'No matching purchase receipt found in uploaded receipts.',
  }
}

/** Run the eligibility rules for a campaign+evidence pair */
export function checkEligibility(
  campaign: Campaign,
  dna: OpportunityDNA
): EligibilityResult {
  const reasons: string[] = []
  const warnings: string[] = []
  const blockers: string[] = []

  // Check expiry
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const expires = new Date(campaign.expiresAt)
  if (expires < today) {
    blockers.push(`Campaign expired on ${campaign.expiresAt}`)
  } else {
    const daysLeft = Math.ceil((expires.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    reasons.push(`Campaign active — expires in ${daysLeft} day(s)`)
  }

  // Check campaign is active
  if (!campaign.isActive) {
    blockers.push('Campaign is no longer accepting submissions')
  }

  // Check required evidence
  for (const req of campaign.requiredEvidence) {
    if (req === 'purchase_receipt') {
      if (dna.hasPurchaseEvidence) {
        reasons.push('Purchase receipt found in uploaded receipts')
      } else {
        blockers.push('Required: purchase receipt — none found matching this product')
      }
    }

    if (req === 'product_ownership_attestation') {
      if (dna.hasOwnedProduct) {
        warnings.push(
          'Product ownership claimed via receipt. Human should attest actual ownership before submission.'
        )
      } else {
        blockers.push('Required: product ownership attestation — not established')
      }
    }

    if (req === 'published_content') {
      if (dna.hasPublishedContent) {
        reasons.push('Prior published content found on a required platform')
      } else {
        warnings.push('No prior published content found on required platforms — may still be eligible with new content')
      }
    }
  }

  // Note on experience
  warnings.push('Estimated compensation is not guaranteed income')
  warnings.push('Purchase evidence does not verify product satisfaction or quality claims')

  const eligible = blockers.length === 0

  return { eligible, reasons, warnings, blockers }
}
