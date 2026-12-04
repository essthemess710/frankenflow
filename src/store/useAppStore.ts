import { useState, useEffect, useCallback } from 'react'
import type { Receipt, Opportunity, MediaAsset, AppTab, OptimizationResult } from '../types'
import { DEMO_CAMPAIGNS } from '../data/demoCampaigns'
import { DEMO_RECEIPTS } from '../data/demoReceipts'
import { detectDuplicates } from '../engine/duplicateDetector'
import { buildDNA, checkEligibility } from '../engine/eligibilityChecker'
import { matchReceiptsToTargets } from '../engine/productMatcher'
import { optimize } from '../engine/optimizer'
import { getAll, putMany, clearStore } from '../storage/db'

// ============================================================
// Central App State
// ============================================================

export type AppState = {
  // Data
  receipts: Receipt[]
  opportunities: Opportunity[]
  mediaAssets: MediaAsset[]

  // UI
  activeTab: AppTab
  availableMinutes: number
  optimizationResult: OptimizationResult | null
  isLoading: boolean
  loadError: string | null

  // Actions
  loadFromDB: () => Promise<void>
  loadDemoData: () => Promise<void>
  clearAllData: () => Promise<void>
  addReceipts: (receipts: Receipt[]) => Promise<void>
  updateOpportunity: (op: Opportunity) => Promise<void>
  setActiveTab: (tab: AppTab) => void
  setAvailableMinutes: (minutes: number) => void
  runOptimizer: (minutes: number) => void
}

function generateOpportunityId(): string {
  return 'opp-' + Math.random().toString(36).slice(2, 11)
}

/** Build Opportunity objects from receipts + campaigns */
function buildOpportunities(receipts: Receipt[], existingOpps: Opportunity[]): Opportunity[] {
  const matchTargets = DEMO_CAMPAIGNS.map(c => ({
    normalizedProductKey: c.normalizedProductKey,
    productName: c.productName,
    brand: c.brand,
  }))

  const matchMap = matchReceiptsToTargets(receipts, matchTargets)
  const allMatches = [...matchMap.values()].flat()

  return DEMO_CAMPAIGNS.map(campaign => {
    // Find existing opp for this campaign so we preserve approvals/drafts
    const existing = existingOpps.find(o => o.campaign.id === campaign.id)

    const dna = buildDNA(campaign, receipts, allMatches, [])
    const eligibility = checkEligibility(campaign, dna)

    const purchaseCostCents = dna.purchaseCostCents ?? 0
    const netValueCents = campaign.estimatedCompensationCents - 0 // incremental costs TBD

    return {
      id: existing?.id ?? generateOpportunityId(),
      campaign,
      dna,
      eligibility,
      netValueCents,
      incrementalCostCents: 0,
      estimatedMinutes: campaign.estimatedTotalMinutes,
      selected: existing?.selected ?? false,
      selectionReason: existing?.selectionReason,
      contentDraft: existing?.contentDraft,
      approvedAt: existing?.approvedAt,
      approvedBy: existing?.approvedBy,
      exportedAt: existing?.exportedAt,
      contentEditedAfterApproval: existing?.contentEditedAfterApproval ?? false,
    } satisfies Opportunity
  })
}

export function useAppStore(): AppState {
  const [receipts, setReceipts] = useState<Receipt[]>([])
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [mediaAssets] = useState<MediaAsset[]>([])
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard')
  const [availableMinutes, setAvailableMinutes] = useState(240)
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)

  const runOptimizer = useCallback((minutes: number) => {
    const result = optimize({ opportunities, availableMinutes: minutes })
    // Apply selection state back to opportunities
    const updatedOpps = opportunities.map(op => ({
      ...op,
      selected: result.selected.includes(op.id),
      selectionReason: result.selected.includes(op.id)
        ? 'Selected by optimizer: highest net value within time budget'
        : result.deferred.find(d => d.id === op.id)?.reason ?? 'Not evaluated',
    }))
    setOpportunities(updatedOpps)
    setOptimizationResult(result)
    putMany('opportunities', updatedOpps).catch(console.error)
  }, [opportunities])

  const loadFromDB = useCallback(async () => {
    setIsLoading(true)
    setLoadError(null)
    try {
      const [storedReceipts, storedOpps] = await Promise.all([
        getAll('receipts'),
        getAll('opportunities'),
      ])
      setReceipts(storedReceipts)
      setOpportunities(storedOpps.length > 0 ? storedOpps : buildOpportunities(storedReceipts, []))
    } catch (err) {
      setLoadError(String(err))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const loadDemoData = useCallback(async () => {
    setIsLoading(true)
    setLoadError(null)
    try {
      const deduped = detectDuplicates(DEMO_RECEIPTS)
      const opps = buildOpportunities(deduped, [])
      await clearStore('receipts')
      await clearStore('opportunities')
      await putMany('receipts', deduped)
      await putMany('opportunities', opps)
      setReceipts(deduped)
      setOpportunities(opps)
    } catch (err) {
      setLoadError(String(err))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const clearAllData = useCallback(async () => {
    setIsLoading(true)
    try {
      await clearStore('receipts')
      await clearStore('opportunities')
      setReceipts([])
      setOpportunities(buildOpportunities([], []))
      setOptimizationResult(null)
    } catch (err) {
      setLoadError(String(err))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const addReceipts = useCallback(async (newReceipts: Receipt[]) => {
    const combined = detectDuplicates([...receipts, ...newReceipts])
    const newOpps = buildOpportunities(combined, opportunities)
    await putMany('receipts', combined)
    await putMany('opportunities', newOpps)
    setReceipts(combined)
    setOpportunities(newOpps)
  }, [receipts, opportunities])

  const updateOpportunity = useCallback(async (op: Opportunity) => {
    const updated = opportunities.map(o => o.id === op.id ? op : o)
    await putMany('opportunities', updated)
    setOpportunities(updated)
  }, [opportunities])

  // Initial load
  useEffect(() => {
    loadFromDB()
  }, [loadFromDB])

  // Re-run optimizer when minutes change (if we have a previous result)
  useEffect(() => {
    if (optimizationResult && opportunities.length > 0) {
      runOptimizer(availableMinutes)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [availableMinutes])

  return {
    receipts,
    opportunities,
    mediaAssets,
    activeTab,
    availableMinutes,
    optimizationResult,
    isLoading,
    loadError,
    loadFromDB,
    loadDemoData,
    clearAllData,
    addReceipts,
    updateOpportunity,
    setActiveTab,
    setAvailableMinutes,
    runOptimizer,
  }
}
