import React, { useState } from 'react'
import type { AppState } from '../store/useAppStore'
import type { Opportunity } from '../types'
import { Card, Badge, Button } from '../components/Card'

function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`
}

function formatMinutes(mins: number): string {
  if (mins < 60) return `${mins}m`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

type Props = { store: AppState }

export function OpportunitiesView({ store }: Props) {
  const { opportunities, updateOpportunity } = store
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'eligible' | 'selected'>('all')

  const filtered = opportunities.filter(op => {
    if (filter === 'eligible') return op.eligibility.eligible
    if (filter === 'selected') return op.selected
    return true
  })

  const eligibleCount = opportunities.filter(o => o.eligibility.eligible).length
  const selectedCount = opportunities.filter(o => o.selected).length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h1 style={{ fontSize: '1.9rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '6px' }}>
          Opportunities
        </h1>
        <p style={{ color: '#d1d5db', fontSize: '0.95rem' }}>
          Evidence-based eligibility analysis. Inspect the DNA behind each decision.
        </p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {([['all', `All (${opportunities.length})`], ['eligible', `Eligible (${eligibleCount})`], ['selected', `Selected (${selectedCount})`]] as const).map(([v, label]) => (
          <button
            key={v}
            onClick={() => setFilter(v)}
            style={{
              padding: '5px 14px',
              borderRadius: '20px',
              fontSize: '0.82rem',
              fontWeight: filter === v ? 600 : 400,
              color: filter === v ? '#fcd34d' : '#9ca3af',
              background: filter === v ? 'rgba(139, 92, 246, 0.2)' : 'transparent',
              border: filter === v ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.1)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card style={{ textAlign: 'center', padding: '48px 32px', background: 'rgba(26, 31, 58, 0.5)' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🔬</div>
          <div style={{ color: '#d1d5db', fontSize: '1rem', marginBottom: '8px', fontWeight: 600 }}>No opportunities match this filter.</div>
          <div style={{ color: '#9ca3af', fontSize: '0.88rem' }}>
            {filter === 'eligible' && 'Load demo data or upload receipts to see eligible campaigns.'}
            {filter === 'selected' && 'Run the optimizer in Mission Control to select opportunities.'}
            {filter === 'all' && 'Load demo data to populate campaigns.'}
          </div>
        </Card>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filtered.map(opp => (
          <OpportunityCard
            key={opp.id}
            opp={opp}
            expanded={expandedId === opp.id}
            onToggle={() => setExpandedId(expandedId === opp.id ? null : opp.id)}
            onUpdate={updateOpportunity}
          />
        ))}
      </div>
    </div>
  )
}

type OppCardProps = {
  opp: Opportunity
  expanded: boolean
  onToggle: () => void
  onUpdate: (opp: Opportunity) => Promise<void>
}

function OpportunityCard({ opp, expanded, onToggle, onUpdate }: OppCardProps) {
  const [draft, setDraft] = useState(opp.contentDraft ?? '')
  const [saving, setSaving] = useState(false)

  const isApproved = !!opp.approvedAt && !opp.contentEditedAfterApproval
  const needsReApproval = !!opp.approvedAt && opp.contentEditedAfterApproval

  async function handleSaveDraft() {
    setSaving(true)
    const wasApproved = !!opp.approvedAt
    await onUpdate({
      ...opp,
      contentDraft: draft,
      // Editing after approval requires re-approval
      contentEditedAfterApproval: wasApproved ? true : opp.contentEditedAfterApproval,
    })
    setSaving(false)
  }

  async function handleApprove() {
    if (!opp.contentDraft?.trim()) return
    setSaving(true)
    await onUpdate({
      ...opp,
      approvedAt: new Date().toISOString(),
      approvedBy: 'human',
      contentEditedAfterApproval: false,
    })
    setSaving(false)
  }

  async function handleRevokeApproval() {
    setSaving(true)
    await onUpdate({
      ...opp,
      approvedAt: undefined,
      approvedBy: undefined,
      contentEditedAfterApproval: false,
    })
    setSaving(false)
  }

  const eligGlow = opp.selected ? 'emerald' : opp.eligibility.eligible ? 'violet' : 'none'

  return (
    <Card glow={eligGlow} style={{ cursor: 'pointer' }} onClick={onToggle} role="button" aria-label={`Opportunity: ${opp.campaign.headline}`}>
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, color: '#f3f4f6', fontSize: '1.02rem' }}>{opp.campaign.headline}</div>
          <div style={{ fontSize: '0.88rem', color: '#d1d5db', marginTop: '2px' }}>{opp.campaign.brand} · {opp.campaign.productName}</div>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
          {opp.selected && <Badge color="emerald">⚡ Selected</Badge>}
          {!opp.eligibility.eligible && <Badge color="red">Ineligible</Badge>}
          {opp.eligibility.eligible && !opp.selected && <Badge color="violet">Eligible</Badge>}
          {isApproved && <Badge color="gold">✓ Approved</Badge>}
          {needsReApproval && <Badge color="copper">Re-approval needed</Badge>}
          <Badge color="gold">{formatCents(opp.campaign.estimatedCompensationCents)}</Badge>
          {opp.campaign.compensationType === 'flat_fee' && <Badge color="emerald">💵 Cash</Badge>}
          {opp.campaign.compensationType === 'product_credit' && <Badge color="violet">🎁 Credit</Badge>}
          {opp.campaign.compensationType === 'revenue_share_estimate' && <Badge color="copper">📈 Rev-share</Badge>}
          <Badge color="gray">{formatMinutes(opp.estimatedMinutes)}</Badge>
        </div>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div
          style={{ marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Optimizer reason */}
          {opp.selectionReason && (
            <div style={{ marginBottom: '12px', padding: '8px 12px', background: 'rgba(10,14,39,0.5)', borderRadius: '6px', fontSize: '0.82rem', color: '#9ca3af' }}>
              <strong style={{ color: '#a78bfa' }}>Optimizer:</strong> {opp.selectionReason}
            </div>
          )}

          {/* Opportunity DNA */}
          <Section title="🧬 Opportunity DNA">
            <DNARow label="Purchase evidence" value={opp.dna.hasPurchaseEvidence} />
            {opp.dna.purchaseDate && <DNARow label="Purchase date" value={opp.dna.purchaseDate} neutral />}
            {opp.dna.purchaseCostCents !== undefined && (
              <DNARow label="Purchase cost" value={formatCents(opp.dna.purchaseCostCents)} neutral />
            )}
            <DNARow label="Published content" value={opp.dna.hasPublishedContent} />
            <div style={{ padding: '8px 10px', fontSize: '0.84rem', color: '#d1d5db', fontStyle: 'italic', background: 'rgba(10,14,39,0.4)', borderRadius: '6px', marginTop: '4px' }}>
              {opp.dna.verificationNotes}
            </div>
          </Section>

          {/* Eligibility */}
          <Section title="✅ Eligibility Check">
            {!opp.eligibility.eligible && opp.eligibility.blockers.length > 0 && (
              <div style={{ padding: '10px 12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', marginBottom: '10px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#f87171', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Why ineligible
                </div>
                {opp.eligibility.blockers.map((b, i) => (
                  <div key={i} style={{ fontSize: '0.88rem', color: '#f87171', marginBottom: '3px' }}>✗ {b}</div>
                ))}
              </div>
            )}
            {opp.eligibility.reasons.map((r, i) => (
              <div key={i} style={{ fontSize: '0.88rem', color: '#34d399', marginBottom: '5px' }}>✓ {r}</div>
            ))}
            {opp.eligibility.warnings.map((w, i) => (
              <div key={i} style={{ fontSize: '0.88rem', color: '#fbbf24', marginBottom: '5px' }}>⚠ {w}</div>
            ))}
            {opp.eligibility.eligible && opp.eligibility.blockers.length === 0 && (
              <div style={{ marginTop: '6px', fontSize: '0.78rem', color: '#6b7280' }}>
                All eligibility checks passed. This opportunity is available to claim.
              </div>
            )}
          </Section>

          {/* Content draft */}
          {opp.eligibility.eligible && (
            <Section title="✍️ Content Draft">
              {needsReApproval && (
                <div style={{ padding: '6px 10px', background: 'rgba(217,119,6,0.15)', borderRadius: '6px', fontSize: '0.8rem', color: '#fbbf24', marginBottom: '8px' }}>
                  ⚠ Content was edited after approval. Re-approval required before export.
                </div>
              )}
              <textarea
                value={draft}
                onChange={e => setDraft(e.target.value)}
                aria-label={`Content draft for ${opp.campaign.headline}`}
                placeholder="Write your content draft here…"
                style={{
                  width: '100%',
                  minHeight: '100px',
                  background: 'rgba(10, 14, 39, 0.8)',
                  border: '1px solid rgba(139, 92, 246, 0.3)',
                  borderRadius: '8px',
                  color: '#f3f4f6',
                  padding: '10px',
                  fontSize: '0.85rem',
                  resize: 'vertical',
                }}
              />
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                <Button
                  variant="secondary"
                  onClick={handleSaveDraft}
                  disabled={saving}
                  aria-label="Save draft"
                >
                  {saving ? 'Saving…' : 'Save Draft'}
                </Button>
                {opp.contentDraft?.trim() && !isApproved && (
                  <Button
                    variant="primary"
                    onClick={handleApprove}
                    disabled={saving}
                    aria-label="Approve this content for export"
                  >
                    ✓ Approve for Export
                  </Button>
                )}
                {isApproved && (
                  <Button
                    variant="ghost"
                    onClick={handleRevokeApproval}
                    disabled={saving}
                    aria-label="Revoke approval"
                  >
                    Revoke Approval
                  </Button>
                )}
                {needsReApproval && opp.contentDraft?.trim() && (
                  <Button
                    variant="primary"
                    onClick={handleApprove}
                    disabled={saving}
                    aria-label="Re-approve content"
                  >
                    ✓ Re-Approve
                  </Button>
                )}
              </div>
            </Section>
          )}
        </div>
      )}
    </Card>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#9ca3af', marginBottom: '10px', fontWeight: 600 }}>{title}</div>
      {children}
    </div>
  )
}

function DNARow({ label, value, neutral }: { label: string; value: boolean | string; neutral?: boolean }) {
  const isString = typeof value === 'string'
  const color = isString || neutral ? '#f3f4f6' : value ? '#34d399' : '#6b7280'
  const icon = isString || neutral ? '' : value ? '✓ ' : '✗ '
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '6px', gap: '12px' }}>
      <span style={{ color: '#d1d5db' }}>{label}</span>
      <span style={{ color, fontWeight: isString ? 400 : 600 }}>
        {icon}{isString ? value : value ? 'yes' : 'no'}
      </span>
    </div>
  )
}
