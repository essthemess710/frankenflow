import React from 'react'
import type { AppState } from '../store/useAppStore'
import { Card, Badge, Button } from '../components/Card'

function formatCents(cents: number): string {
  const dollars = Math.floor(cents / 100)
  const remaining = cents % 100
  return `$${dollars}.${remaining.toString().padStart(2, '0')}`
}

function formatMinutes(mins: number): string {
  if (mins < 60) return `${mins}m`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

type Props = { store: AppState }

export function DashboardView({ store }: Props) {
  const {
    receipts, opportunities, availableMinutes,
    setAvailableMinutes, runOptimizer, loadDemoData,
    optimizationResult, isLoading,
  } = store

  const eligible = opportunities.filter(o => o.eligibility.eligible)
  const selected = opportunities.filter(o => o.selected)
  const totalValue = selected.reduce((s, o) => s + o.netValueCents, 0)
  const totalTime = selected.reduce((s, o) => s + o.estimatedMinutes, 0)
  const approved = opportunities.filter(o => o.approvedAt && !o.contentEditedAfterApproval)

  const hasDemoData = receipts.some(r => r.id.startsWith('rcpt-00'))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '4px' }}>
          Mission Queue
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
          Your most financially valuable use of time today, based on what you own and what you qualify for.
        </p>
      </div>

      {/* Load demo CTA when empty */}
      {receipts.length === 0 && (
        <Card glow="violet" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>⚡</div>
          <h2 style={{ color: '#a78bfa', marginBottom: '8px' }}>No receipts loaded</h2>
          <p style={{ color: '#9ca3af', marginBottom: '20px', maxWidth: '400px', margin: '0 auto 20px' }}>
            Load fictional demonstration data to see the full FrankenFlow experience, or upload your own receipts.
          </p>
          <Button onClick={loadDemoData} disabled={isLoading} aria-label="Load fictional demo data">
            {isLoading ? 'Loading…' : '✨ Load Demo Data'}
          </Button>
        </Card>
      )}

      {/* Stats row */}
      {receipts.length > 0 && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
            <StatCard label="Receipts" value={receipts.filter(r => !r.isDuplicate).length.toString()} sub="unique purchases" glow="none" />
            <StatCard label="Eligible" value={eligible.length.toString()} sub="of 15 campaigns" glow="emerald" />
            <StatCard label="Selected" value={selected.length.toString()} sub="by optimizer" glow="violet" />
            <StatCard label="Potential Earnings" value={formatCents(selected.reduce((s, o) => s + o.campaign.estimatedCompensationCents, 0))} sub="estimated, not guaranteed" glow="gold" />
            <StatCard label="Time Required" value={formatMinutes(totalTime)} sub={`of ${formatMinutes(availableMinutes)} available`} glow="copper" />
          </div>

          {/* Time Budget Slider */}
          <Card glow="violet">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div>
                <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#f3f4f6' }}>Available Time Budget</h2>
                <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Drag to adjust how much time you have today</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fcd34d' }}>
                  {formatMinutes(availableMinutes)}
                </span>
              </div>
            </div>
            <input
              type="range"
              min={15}
              max={480}
              step={15}
              value={availableMinutes}
              onChange={e => setAvailableMinutes(parseInt(e.target.value))}
              aria-label="Available time in minutes"
              style={{ width: '100%', accentColor: '#8b5cf6', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#6b7280', marginTop: '4px' }}>
              <span>15 min</span>
              <span>2h</span>
              <span>4h</span>
              <span>8h</span>
            </div>
            <div style={{ marginTop: '12px' }}>
              <Button
                onClick={() => runOptimizer(availableMinutes)}
                disabled={isLoading}
                aria-label="Run optimizer to find best opportunities"
              >
                ⚡ Find Best Opportunities
              </Button>
              {optimizationResult && (
                <span style={{ marginLeft: '12px', fontSize: '0.8rem', color: '#6b7280' }}>
                  Computed {new Date(optimizationResult.computedAt).toLocaleTimeString()}
                </span>
              )}
            </div>
          </Card>

          {/* Selected Opportunities */}
          {selected.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#f3f4f6', marginBottom: '12px' }}>
                🎯 Recommended Missions
                <span style={{ marginLeft: '8px', fontSize: '0.8rem', color: '#9ca3af', fontWeight: 400 }}>
                  {formatMinutes(totalTime)} · {formatCents(totalValue)} net value
                </span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {selected.map(opp => (
                  <OpportunityRow key={opp.id} opp={opp} onSelect={() => store.setActiveTab('opportunities')} />
                ))}
              </div>
            </div>
          )}

          {/* Demo data notice */}
          {hasDemoData && (
            <Card style={{ padding: '12px 16px' }}>
              <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                ⚗️ <strong style={{ color: '#9ca3af' }}>Demo mode:</strong> All campaigns, brands, and receipts are entirely fictional.
                Estimated compensation is not guaranteed income.
                A purchase does not prove product usage or satisfaction.
              </p>
            </Card>
          )}
        </>
      )}
    </div>
  )
}

function StatCard({ label, value, sub, glow }: { label: string; value: string; sub: string; glow: 'none' | 'emerald' | 'violet' | 'gold' | 'copper' }) {
  return (
    <Card glow={glow} style={{ padding: '16px' }}>
      <div style={{ fontSize: '0.72rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>{label}</div>
      <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#f3f4f6' }}>{value}</div>
      <div style={{ fontSize: '0.72rem', color: '#6b7280' }}>{sub}</div>
    </Card>
  )
}

function OpportunityRow({ opp, onSelect }: { opp: { campaign: { brand: string; headline: string; estimatedCompensationCents: number; estimatedTotalMinutes: number; compensationType: string }; eligibility: { eligible: boolean }; approvedAt?: string; contentEditedAfterApproval: boolean; id: string }; onSelect: () => void }) {
  const isApproved = opp.approvedAt && !opp.contentEditedAfterApproval
  return (
    <Card glow="emerald" style={{ padding: '14px 18px', cursor: 'pointer' }} onClick={onSelect}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, color: '#f3f4f6', fontSize: '0.95rem' }}>{opp.campaign.headline}</div>
          <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{opp.campaign.brand}</div>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Badge color="gold">{formatCents(opp.campaign.estimatedCompensationCents)}</Badge>
          <Badge color="violet">{formatMinutes(opp.campaign.estimatedTotalMinutes)}</Badge>
          {isApproved && <Badge color="emerald">✓ Approved</Badge>}
          {opp.approvedAt && opp.contentEditedAfterApproval && <Badge color="copper">Re-approval needed</Badge>}
        </div>
      </div>
    </Card>
  )
}
