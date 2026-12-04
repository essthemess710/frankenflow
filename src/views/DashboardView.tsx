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
  const totalTime = selected.reduce((s, o) => s + o.estimatedMinutes, 0)

  const hasDemoData = receipts.some(r => r.id.startsWith('rcpt-00'))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Title */}
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#fcd34d', marginBottom: '6px', letterSpacing: '-0.03em' }}>
          Mission Control
        </h1>
        <p style={{ color: '#d4a5ff', fontSize: '1rem', marginBottom: '4px', fontWeight: 500 }}>
          What is the most valuable use of my available time today?
        </p>
        <p style={{ color: '#9ca3af', fontSize: '0.85rem' }}>
          Based on what you own, what you qualify for, and how much time you have.
        </p>
      </div>

      {/* Load demo CTA when empty */}
      {receipts.length === 0 && (
        <Card glow="violet" style={{ textAlign: 'center', padding: '40px 20px', border: '2px solid rgba(163, 230, 53, 0.4)', background: 'linear-gradient(135deg, rgba(163, 230, 53, 0.08), rgba(132, 204, 22, 0.08))' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>⚡</div>
          <h2 style={{ color: '#a3e635', marginBottom: '8px', fontSize: '1.3rem' }}>Load Demo Data</h2>
          <p style={{ color: '#d1d5db', marginBottom: '20px', maxWidth: '500px', margin: '0 auto 20px' }}>
            Try FrankenFlow with 15 fictional campaigns and 10 demo receipts. See the full experience in action.
          </p>
          <Button onClick={loadDemoData} disabled={isLoading} aria-label="Load fictional demo data" style={{ background: 'linear-gradient(135deg, #a3e635, #84cc16)', color: '#1a1f3a', padding: '12px 32px', fontSize: '1rem' }}>
            {isLoading ? 'Loading…' : '✨ Load Demo Data'}
          </Button>
          <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '16px' }}>
            All brands, products, and campaigns are entirely fictional.
          </p>
        </Card>
      )}

      {/* Stats row */}
      {receipts.length > 0 && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
            <StatCard label="Potential Revenue" value={formatCents(selected.reduce((s, o) => s + o.campaign.estimatedCompensationCents, 0))} sub="estimated, not guaranteed" glow="gold" highlight />
            <StatCard label="Selected Tasks" value={selected.length.toString()} sub={`from ${eligible.length} eligible`} glow="emerald" />
            <StatCard label="Production Time" value={formatMinutes(totalTime)} sub={`of ${formatMinutes(availableMinutes)} available`} glow="violet" />
            <StatCard label="Remaining Time" value={formatMinutes(Math.max(0, availableMinutes - totalTime))} sub="after selected tasks" glow="copper" />
          </div>

          {/* Time Budget Slider */}
          <Card glow="violet" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(109, 40, 217, 0.1))' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#d4a5ff' }}>Available Time Budget</h2>
                <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Adjust to see which opportunities fit your schedule</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fcd34d' }}>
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
              style={{ width: '100%', accentColor: '#a3e635', cursor: 'pointer', height: '8px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#6b7280', marginTop: '6px' }}>
              <span>15 min</span>
              <span>2h</span>
              <span>4h</span>
              <span>8h</span>
            </div>
            <div style={{ marginTop: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Button
                onClick={() => runOptimizer(availableMinutes)}
                disabled={isLoading}
                aria-label="Run optimizer to find best opportunities"
                style={{ background: 'linear-gradient(135deg, #a3e635, #84cc16)', color: '#1a1f3a', fontWeight: 700 }}
              >
                ⚡ Optimize My Day
              </Button>
              {optimizationResult && (
                <span style={{ alignSelf: 'center', fontSize: '0.8rem', color: '#9ca3af' }}>
                  Computed {new Date(optimizationResult.computedAt).toLocaleTimeString()}
                </span>
              )}
            </div>
          </Card>

          {/* Selected Opportunities */}
          {selected.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#a3e635', marginBottom: '8px' }}>
                🎯 Your Optimized Missions
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '12px' }}>
                {selected.length} task{selected.length === 1 ? '' : 's'} selected · {formatMinutes(totalTime)} total · {formatCents(selected.reduce((s, o) => s + o.campaign.estimatedCompensationCents, 0))} est. revenue (not guaranteed)
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {selected.map((opp, i) => (
                  <OpportunityRow key={opp.id} opp={opp} rank={i + 1} onSelect={() => store.setActiveTab('opportunities')} />
                ))}
              </div>
            </div>
          )}

          {/* Deferred Opportunities Summary */}
          {optimizationResult && optimizationResult.deferred.length > 0 && (
            <Card style={{ padding: '16px', background: 'rgba(45, 53, 97, 0.5)' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#d1d5db', marginBottom: '8px' }}>
                {optimizationResult.deferred.length} Opportunities Deferred
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {optimizationResult.deferred.slice(0, 3).map(d => {
                  const opp = opportunities.find(o => o.id === d.id)
                  return (
                    <div key={d.id} style={{ fontSize: '0.78rem', color: '#9ca3af' }}>
                      <strong style={{ color: '#d1d5db' }}>{opp?.campaign.headline ?? 'Unknown'}</strong> — {d.reason}
                    </div>
                  )
                })}
                {optimizationResult.deferred.length > 3 && (
                  <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '4px' }}>
                    + {optimizationResult.deferred.length - 3} more (view in Opportunities tab)
                  </div>
                )}
              </div>
            </Card>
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

function StatCard({ label, value, sub, glow, highlight }: { label: string; value: string; sub: string; glow: 'none' | 'emerald' | 'violet' | 'gold' | 'copper'; highlight?: boolean }) {
  return (
    <Card glow={glow} style={{ padding: '16px', background: highlight ? 'linear-gradient(135deg, rgba(251, 191, 36, 0.12), rgba(217, 119, 6, 0.12))' : undefined }}>
      <div style={{ fontSize: '0.72rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>{label}</div>
      <div style={{ fontSize: '1.4rem', fontWeight: 700, color: highlight ? '#fcd34d' : '#f3f4f6' }}>{value}</div>
      <div style={{ fontSize: '0.72rem', color: '#6b7280' }}>{sub}</div>
    </Card>
  )
}

function OpportunityRow({ opp, rank, onSelect }: { opp: { campaign: { brand: string; headline: string; estimatedCompensationCents: number; estimatedTotalMinutes: number; compensationType: string; isDemoData: boolean }; eligibility: { eligible: boolean }; approvedAt?: string; contentEditedAfterApproval: boolean; id: string; selectionReason?: string }; rank: number; onSelect: () => void }) {
  const isApproved = opp.approvedAt && !opp.contentEditedAfterApproval
  const isDemoData = opp.campaign.isDemoData
  return (
    <Card glow="emerald" style={{ padding: '14px 18px', cursor: 'pointer', border: rank <= 3 ? '2px solid rgba(163, 230, 53, 0.4)' : undefined }} onClick={onSelect}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: rank === 1 ? 'linear-gradient(135deg, #fcd34d, #fbbf24)' : rank === 2 ? 'linear-gradient(135deg, #d4a5ff, #a78bfa)' : 'rgba(163, 230, 53, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '0.9rem',
            color: rank <= 2 ? '#1a1f3a' : '#a3e635',
          }}>
            #{rank}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, color: '#f3f4f6', fontSize: '0.95rem' }}>
              {opp.campaign.headline}
              {isDemoData && <span style={{ marginLeft: '6px', fontSize: '0.7rem', color: '#6b7280' }}>(Demo)</span>}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{opp.campaign.brand}</div>
            {opp.selectionReason && (
              <div style={{ fontSize: '0.72rem', color: '#6b7280', marginTop: '2px', fontStyle: 'italic' }}>
                {opp.selectionReason}
              </div>
            )}
          </div>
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
