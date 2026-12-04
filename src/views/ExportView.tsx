import { useState } from 'react'
import type { AppState } from '../store/useAppStore'
import type { Opportunity } from '../types'
import { Card, Badge, Button } from '../components/Card'
import { generateICS, type CalendarEvent } from '../utils/calendarExport'

// ============================================================
// Export View
// Requires explicit human approval before any content package
// is generated. Approval is enforced here (not just in the UI).
// ============================================================

function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`
}

type Props = { store: AppState }

export function ExportView({ store }: Props) {
  const { opportunities, updateOpportunity } = store
  const [exported, setExported] = useState<string[]>([])
  const [confirmingId, setConfirmingId] = useState<string | null>(null)

  function handleCalendarExport() {
    const events: CalendarEvent[] = approved.map(opp => {
      const expiresDate = new Date(opp.campaign.expiresAt)
      const startDate = new Date(expiresDate)
      startDate.setDate(startDate.getDate() - 7) // 1 week before expiry
      return {
        title: `Create: ${opp.campaign.headline}`,
        description: `${opp.campaign.brand} - ${opp.campaign.productName}\\n\\nTasks: ${opp.campaign.contentTasks.map(t => t.deliverables).join('; ')}\\n\\nExpires: ${opp.campaign.expiresAt}`,
        startDate,
        endDate: expiresDate,
        location: 'FrankenFlow',
      }
    })

    if (events.length === 0) {
      alert('No approved opportunities to export to calendar.')
      return
    }

    const ics = generateICS(events)
    downloadTextFile('frankenflow-calendar.ics', ics)
  }

  // Only show approved, non-re-approval-needed opportunities
  const approved = opportunities.filter(
    op => op.approvedAt && !op.contentEditedAfterApproval && op.contentDraft?.trim()
  )

  const pendingApproval = opportunities.filter(
    op => op.eligibility.eligible && (!op.approvedAt || op.contentEditedAfterApproval) && op.contentDraft?.trim()
  )

  const noContent = opportunities.filter(
    op => op.eligibility.eligible && !op.contentDraft?.trim()
  )

  async function handleExport(opp: Opportunity) {
    // ── ENFORCEMENT: approval is required before export ──
    if (!opp.approvedAt || opp.contentEditedAfterApproval) {
      alert('Export blocked: this content has not been approved, or was edited after approval. Approve it in the Opportunities tab first.')
      return
    }

    if (!opp.contentDraft?.trim()) {
      alert('Export blocked: content draft is empty.')
      return
    }

    // Generate export package
    const pkg = buildExportPackage(opp)
    downloadTextFile(`frankenflow-${opp.campaign.brand.replace(/\s+/g, '_')}-${opp.id}.txt`, pkg)

    // Record export timestamp
    await updateOpportunity({
      ...opp,
      exportedAt: new Date().toISOString(),
    })

    setExported(prev => [...prev, opp.id])
    setConfirmingId(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '4px' }}>
          Export
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
          Download approved content packages. Approval is required. Edited content requires re-approval.
        </p>
      </div>

      {/* Disclaimer */}
      <Card style={{ padding: '14px 18px', borderColor: 'rgba(251,191,36,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.82rem', color: '#9ca3af' }}>
              <strong style={{ color: '#fcd34d' }}>⚠ Important:</strong>{' '}
              Estimated compensation figures are not guaranteed income. A purchase does not prove product usage, satisfaction, or quality. All demo data is fictional. Only export content you personally wrote and can honestly stand behind.
            </p>
          </div>
          {approved.length > 0 && (
            <Button variant="secondary" onClick={handleCalendarExport} aria-label="Export deadlines to calendar">
              📅 Export to Calendar
            </Button>
          )}
        </div>
      </Card>

      {/* Approved and ready */}
      {approved.length > 0 && (
        <div>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#34d399', marginBottom: '12px' }}>
            ✓ Approved &amp; Ready to Export ({approved.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {approved.map(opp => {
              const wasExported = exported.includes(opp.id) || !!opp.exportedAt
              const confirming = confirmingId === opp.id
              return (
                <Card key={opp.id} glow="emerald" style={{ padding: '16px 18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#f3f4f6' }}>{opp.campaign.headline}</div>
                      <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{opp.campaign.brand}</div>
                      <div style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '4px' }}>
                        Approved {new Date(opp.approvedAt!).toLocaleString()}
                        {opp.exportedAt && ` · Last exported ${new Date(opp.exportedAt).toLocaleString()}`}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <Badge color="gold">{formatCents(opp.campaign.estimatedCompensationCents)}</Badge>
                      {wasExported && <Badge color="emerald">✓ Exported</Badge>}

                      {!confirming ? (
                        <Button
                          variant="primary"
                          onClick={() => setConfirmingId(opp.id)}
                          aria-label={`Download content package for ${opp.campaign.headline}`}
                        >
                          📦 Download Package
                        </Button>
                      ) : (
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.82rem', color: '#fcd34d' }}>Confirm export?</span>
                          <Button variant="primary" onClick={() => handleExport(opp)}>Yes, Export</Button>
                          <Button variant="secondary" onClick={() => setConfirmingId(null)}>Cancel</Button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content preview */}
                  <div style={{
                    marginTop: '12px',
                    padding: '10px',
                    background: 'rgba(10,14,39,0.5)',
                    borderRadius: '6px',
                    fontSize: '0.83rem',
                    color: '#d1d5db',
                    whiteSpace: 'pre-wrap',
                    maxHeight: '100px',
                    overflow: 'hidden',
                    position: 'relative',
                  }}>
                    {opp.contentDraft}
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30px', background: 'linear-gradient(transparent, rgba(10,14,39,0.9))' }} />
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* Pending approval */}
      {pendingApproval.length > 0 && (
        <div>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#fbbf24', marginBottom: '8px' }}>
            ⏳ Awaiting Approval ({pendingApproval.length})
          </h2>
          <p style={{ fontSize: '0.82rem', color: '#6b7280', marginBottom: '12px' }}>
            Go to the Opportunities tab to approve these before they can be exported.
          </p>
          {pendingApproval.map(opp => (
            <Card key={opp.id} style={{ padding: '12px 16px', marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <div style={{ fontWeight: 500, color: '#f3f4f6', fontSize: '0.9rem' }}>{opp.campaign.headline}</div>
                  <div style={{ fontSize: '0.78rem', color: '#9ca3af' }}>{opp.campaign.brand}</div>
                </div>
                {opp.approvedAt && opp.contentEditedAfterApproval && (
                  <Badge color="copper">Edited after approval</Badge>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* No content yet */}
      {noContent.length > 0 && (
        <div>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#6b7280', marginBottom: '8px' }}>
            📝 No Content Yet ({noContent.length} eligible)
          </h2>
          <p style={{ fontSize: '0.82rem', color: '#6b7280' }}>
            Write drafts in the Opportunities tab to unlock these.
          </p>
        </div>
      )}

      {approved.length === 0 && pendingApproval.length === 0 && noContent.length === 0 && (
        <Card style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ color: '#6b7280' }}>No eligible opportunities yet. Load receipts and run the optimizer to get started.</div>
        </Card>
      )}
    </div>
  )
}

function buildExportPackage(opp: Opportunity): string {
  const lines = [
    '=== FRANKENFLOW CONTENT PACKAGE ===',
    '',
    `Campaign:     ${opp.campaign.headline}`,
    `Brand:        ${opp.campaign.brand}`,
    `Product:      ${opp.campaign.productName}`,
    `Platform(s):  ${opp.campaign.contentTasks.map(t => t.platform).join(', ')}`,
    `Est. Compensation: ${formatCents(opp.campaign.estimatedCompensationCents)} (${opp.campaign.compensationType.replace(/_/g, ' ')})`,
    '',
    '--- DISCLOSURES ---',
    '• Estimated compensation is not guaranteed income.',
    '• A purchase does not prove product satisfaction or quality.',
    '• All receipts used for eligibility are retained locally.',
    '',
    `Approved by:  ${opp.approvedBy ?? 'human'}`,
    `Approved at:  ${opp.approvedAt}`,
    `Exported at:  ${new Date().toISOString()}`,
    '',
    '--- CONTENT DRAFT ---',
    '',
    opp.contentDraft ?? '',
    '',
    '--- DELIVERABLES ---',
    ...opp.campaign.contentTasks.map(t => `• ${t.deliverables}`),
    '',
    '=== END OF PACKAGE ===',
  ]
  return lines.join('\n')
}

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
