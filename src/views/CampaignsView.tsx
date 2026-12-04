import React, { useState } from 'react'
import { DEMO_CAMPAIGNS } from '../data/demoCampaigns'
import { Card, Badge } from '../components/Card'

function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(0)}`
}

function formatMinutes(mins: number): string {
  if (mins < 60) return `${mins}m`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

export function CampaignsView() {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '4px' }}>
          Campaigns
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
          15 fictional demonstration campaigns. All brands and products are entirely invented.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {DEMO_CAMPAIGNS.map(campaign => {
          const isOpen = expanded === campaign.id
          return (
            <Card
              key={campaign.id}
              glow={isOpen ? 'violet' : 'none'}
              style={{ cursor: 'pointer' }}
              onClick={() => setExpanded(isOpen ? null : campaign.id)}
              role="button"
              aria-label={`View campaign: ${campaign.headline}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: '#f3f4f6' }}>{campaign.headline}</div>
                  <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{campaign.brand} · {campaign.productName}</div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <Badge color="gold">{formatCents(campaign.estimatedCompensationCents)}</Badge>
                  <Badge color="violet">{formatMinutes(campaign.estimatedTotalMinutes)}</Badge>
                  <Badge color="gray">{campaign.compensationType.replace(/_/g, ' ')}</Badge>
                </div>
              </div>

              {isOpen && (
                <div style={{ marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px' }}>
                  <p style={{ color: '#d1d5db', fontSize: '0.85rem', marginBottom: '12px' }}>{campaign.description}</p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                    <InfoBlock label="Expires">
                      {campaign.expiresAt}
                    </InfoBlock>
                    <InfoBlock label="Max Submissions">
                      {campaign.maxSubmissionsPerCreator} per creator
                    </InfoBlock>
                    <InfoBlock label="Compensation Notes">
                      {campaign.compensationNotes}
                    </InfoBlock>
                    <InfoBlock label="Required Evidence">
                      {campaign.requiredEvidence.map(e => (
                        <Badge key={e} color="copper" style={{ marginRight: '4px' }}>{e.replace(/_/g, ' ')}</Badge>
                      ))}
                    </InfoBlock>
                  </div>

                  <div style={{ marginTop: '12px' }}>
                    <div style={{ fontSize: '0.78rem', color: '#6b7280', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Content Tasks</div>
                    {campaign.contentTasks.map((task, i) => (
                      <div key={i} style={{ fontSize: '0.83rem', color: '#d1d5db', marginBottom: '4px' }}>
                        <span style={{ color: '#a78bfa' }}>📹</span> {task.type.replace(/_/g, ' ')} on {task.platform} · {formatMinutes(task.durationMinutes)} · {task.deliverables}
                      </div>
                    ))}
                  </div>

                  {campaign.exclusivityTags.length > 0 && (
                    <div style={{ marginTop: '10px', fontSize: '0.78rem', color: '#6b7280' }}>
                      Exclusivity: {campaign.exclusivityTags.join(', ')}
                    </div>
                  )}
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}

function InfoBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ fontSize: '0.72rem', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>{label}</div>
      <div style={{ fontSize: '0.83rem', color: '#d1d5db' }}>{children}</div>
    </div>
  )
}
