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
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '4px' }}>
          Opportunities
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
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
        <p style={{ color: '#6b7280' }}>No opportunities match this filter.</p>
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
          <div style={{ fontWeight: 600, color: '#f3f4f6', fontSize: '0.95rem' }}>{opp.campaign.headline}</div>
          <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{opp.campaign.brand} · {opp.campaign.productName}</div>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
          {opp.selected && <Badge color="emerald">⚡ Selected</Badge>}
          {!opp.eligibility.eligible && <Badge color="red">Ineligible</Badge>}
          {opp.eligibility.eligible && !opp.selected && <Badge color="violet">Eligible</Badge>}
          {isApproved && <Badge color="gold">✓ Approved</Badge>}
          {needsReApproval && <Badge color="copper">Re-approval needed</Badge>}
          <Badge color="gold">{formatCents(opp.campaign.estimatedCompensationCents)}</Badge>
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
            <div style={{ padding: '6px 0', fontSize: '0.78rem', color: '#6b7280', fontStyle: 'italic' }}>
              {opp.dna.verificationNotes}
            </div>
          </Section>

          {/* Eligibility */}
          <Section title="✅ Eligibility Check">
            {opp.eligibility.reasons.map((r, i) => (
              <div key={i} style={{ fontSize: '0.82rem', color: '#34d399', marginBottom: '3px' }}>✓ {r}</div>
            ))}
            {opp.eligibility.warnings.map((w, i) => (
              <div key={i} style={{ fontSize: '0.82rem', color: '#fbbf24', marginBottom: '3px' }}>⚠ {w}</div>
            ))}
            {opp.eligibility.blockers.map((b, i) => (
              <div key={i} style={{ fontSize: '0.82rem', color: '#f87171', marginBottom: '3px' }}>✗ {b}</div>
            ))}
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
    <div style={{ marginBottom: '16px' }}>
      <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6b7280', marginBottom: '8px' }}>{title}</div>
      {children}
    </div>
  )
}

function DNARow({ label, value, neutral }: { label: string; value: boolean | string; neutral?: boolean }) {
  const isString = typeof value === 'string'
  const color = isString || neutral ? '#d1d5db' : value ? '#34d399' : '#6b7280'
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '4px' }}>
      <span style={{ color: '#9ca3af' }}>{label}</span>
      <span style={{ color }}>
        {isString ? value : value ? '✓ yes' : '— no'}
      </span>
    </div>
  )
}
