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

  // Separate cash from product credits
  const totalCashCents = selected
    .filter(o => o.campaign.compensationType === 'flat_fee')
    .reduce((s, o) => s + o.campaign.estimatedCompensationCents, 0)
  const totalCreditsCents = selected
    .filter(o => o.campaign.compensationType === 'product_credit')
    .reduce((s, o) => s + o.campaign.estimatedCompensationCents, 0)
  const totalRevShareCents = selected
    .filter(o => o.campaign.compensationType === 'revenue_share_estimate')
    .reduce((s, o) => s + o.campaign.estimatedCompensationCents, 0)

  const hasDemoData = receipts.some(r => r.id.startsWith('rcpt-00'))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '8px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#fcd34d', marginBottom: '10px', letterSpacing: '-0.03em' }}>
          Mission Control
        </h1>
        <p style={{ color: '#d4a5ff', fontSize: '1.1rem', marginBottom: '6px', fontWeight: 600 }}>
          What is the most valuable use of my available time today?
        </p>
        <p style={{ color: '#d1d5db', fontSize: '0.92rem' }}>
          Based on what you own, what you qualify for, and how much time you have.
        </p>
      </div>

      {/* Load demo CTA when empty */}
      {receipts.length === 0 && (
        <Card glow="violet" style={{ textAlign: 'center', padding: '56px 32px', border: '2px solid rgba(163, 230, 53, 0.4)', background: 'linear-gradient(135deg, rgba(163, 230, 53, 0.08), rgba(132, 204, 22, 0.08))' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>⚡</div>
          <h2 style={{ color: '#a3e635', marginBottom: '12px', fontSize: '1.5rem', fontWeight: 700 }}>Load Demo Data</h2>
          <p style={{ color: '#d1d5db', marginBottom: '24px', maxWidth: '540px', margin: '0 auto 24px', fontSize: '1rem', lineHeight: 1.6 }}>
            See the full workflow in 30 seconds: 15 fictional campaigns, 10 demo receipts,
            real eligibility analysis and time-budget optimization — all running locally in your browser.
          </p>
          <Button onClick={loadDemoData} disabled={isLoading} aria-label="Load fictional demo data" style={{ background: 'linear-gradient(135deg, #a3e635, #84cc16)', color: '#1a1f3a', padding: '14px 40px', fontSize: '1.05rem', fontWeight: 700 }}>
            {isLoading ? 'Loading…' : '✨ Load Demo Data'}
          </Button>
          <p style={{ fontSize: '0.82rem', color: '#6b7280', marginTop: '16px' }}>
            All brands, products, and campaigns are entirely fictional.
          </p>
        </Card>
      )}

      {/* Stats row */}
      {receipts.length > 0 && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <Card glow="gold" style={{ padding: '20px', background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.12), rgba(217, 119, 6, 0.12))' }}>
              <div style={{ fontSize: '0.78rem', color: '#d1d5db', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px', fontWeight: 500 }}>Estimated Revenue</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fcd34d', marginBottom: '6px' }}>
                {formatCents(totalCashCents + totalCreditsCents + totalRevShareCents)}
              </div>
              {/* Cash / credits breakdown */}
              {(totalCashCents > 0 || totalCreditsCents > 0 || totalRevShareCents > 0) && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {totalCashCents > 0 && (
                    <div style={{ fontSize: '0.74rem', color: '#a3e635', display: 'flex', justifyContent: 'space-between' }}>
                      <span>💵 Cash fees</span><span>{formatCents(totalCashCents)}</span>
                    </div>
                  )}
                  {totalCreditsCents > 0 && (
                    <div style={{ fontSize: '0.74rem', color: '#d4a5ff', display: 'flex', justifyContent: 'space-between' }}>
                      <span>🎁 Product credits</span><span>{formatCents(totalCreditsCents)}</span>
                    </div>
                  )}
                  {totalRevShareCents > 0 && (
                    <div style={{ fontSize: '0.74rem', color: '#fbbf24', display: 'flex', justifyContent: 'space-between' }}>
                      <span>📈 Rev-share est.</span><span>{formatCents(totalRevShareCents)}</span>
                    </div>
                  )}
                  <div style={{ fontSize: '0.68rem', color: '#6b7280', marginTop: '2px' }}>not guaranteed income</div>
                </div>
              )}
              {totalCashCents + totalCreditsCents + totalRevShareCents === 0 && (
                <div style={{ fontSize: '0.78rem', color: '#9ca3af' }}>not guaranteed income</div>
              )}
            </Card>
            <StatCard label="Selected Tasks" value={selected.length.toString()} sub={`from ${eligible.length} eligible`} glow="emerald" />
            <StatCard label="Production Time" value={formatMinutes(totalTime)} sub={`of ${formatMinutes(availableMinutes)} available`} glow="violet" />
            <StatCard label="Remaining Time" value={formatMinutes(Math.max(0, availableMinutes - totalTime))} sub="after selected tasks" glow="copper" />
          </div>

          {/* Time Budget Slider */}
          <Card glow="violet" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(109, 40, 217, 0.1))' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#d4a5ff' }}>Available Time Budget</h2>
                <p style={{ fontSize: '0.88rem', color: '#d1d5db', marginTop: '2px' }}>Adjust to see which opportunities fit your schedule</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '2rem', fontWeight: 700, color: '#fcd34d' }}>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#9ca3af', marginTop: '8px' }}>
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
                <span style={{ alignSelf: 'center', fontSize: '0.86rem', color: '#d1d5db' }}>
                  Computed {new Date(optimizationResult.computedAt).toLocaleTimeString()}
                </span>
              )}
            </div>
          </Card>

          {/* Selected Opportunities */}
          {selected.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#a3e635', marginBottom: '10px' }}>
                🎯 Your Optimized Missions
              </h2>
              <p style={{ fontSize: '0.92rem', color: '#d1d5db', marginBottom: '14px' }}>
                {selected.length} task{selected.length === 1 ? '' : 's'} selected · {formatMinutes(totalTime)} total
                {totalCashCents > 0 && ` · ${formatCents(totalCashCents)} cash`}
                {totalCreditsCents > 0 && ` · ${formatCents(totalCreditsCents)} product credits`}
                {totalRevShareCents > 0 && ` · ${formatCents(totalRevShareCents)} rev-share est.`}
                {' '}(not guaranteed income)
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
            <Card style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <p style={{ fontSize: '0.86rem', color: '#d1d5db' }}>
                ⚗ <strong style={{ color: '#a3e635' }}>Demo mode:</strong> All campaigns, brands, and receipts are entirely fictional.
                Estimated compensation is not guaranteed income.
                A purchase does not prove product usage or satisfaction.
              </p>
              <Button variant="secondary" onClick={loadDemoData} disabled={isLoading} aria-label="Reload demo data with fresh dates" style={{ fontSize: '0.84rem' }}>
                🔄 Refresh Demo Data
              </Button>
            </Card>
          )}
        </>
      )}
    </div>
  )
}

function StatCard({ label, value, sub, glow, highlight }: { label: string; value: string; sub: string; glow: 'none' | 'emerald' | 'violet' | 'gold' | 'copper'; highlight?: boolean }) {
  return (
    <Card glow={glow} style={{ padding: '20px', background: highlight ? 'linear-gradient(135deg, rgba(251, 191, 36, 0.12), rgba(217, 119, 6, 0.12))' : undefined }}>
      <div style={{ fontSize: '0.78rem', color: '#d1d5db', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px', fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: '1.6rem', fontWeight: 700, color: highlight ? '#fcd34d' : '#f3f4f6', marginBottom: '4px' }}>{value}</div>
      <div style={{ fontSize: '0.78rem', color: '#9ca3af' }}>{sub}</div>
    </Card>
  )
}

function OpportunityRow({ opp, rank, onSelect }: { opp: { campaign: { brand: string; headline: string; estimatedCompensationCents: number; estimatedTotalMinutes: number; compensationType: string; isDemoData: boolean }; eligibility: { eligible: boolean }; approvedAt?: string; contentEditedAfterApproval: boolean; id: string; selectionReason?: string }; rank: number; onSelect: () => void }) {
  const isApproved = opp.approvedAt && !opp.contentEditedAfterApproval
  const isDemoData = opp.campaign.isDemoData
  return (
    <Card glow="emerald" style={{ padding: '18px 20px', cursor: 'pointer', border: rank <= 3 ? '2px solid rgba(163, 230, 53, 0.5)' : undefined }} onClick={onSelect}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1 }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: rank === 1 ? 'linear-gradient(135deg, #fcd34d, #fbbf24)' : rank === 2 ? 'linear-gradient(135deg, #d4a5ff, #a78bfa)' : 'rgba(163, 230, 53, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '1rem',
            color: rank <= 2 ? '#1a1f3a' : '#a3e635',
          }}>
            #{rank}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, color: '#f3f4f6', fontSize: '1.02rem' }}>
              {opp.campaign.headline}
              {isDemoData && <span style={{ marginLeft: '8px', fontSize: '0.76rem', color: '#9ca3af' }}>(Demo)</span>}
            </div>
            <div style={{ fontSize: '0.88rem', color: '#d1d5db', marginTop: '2px' }}>{opp.campaign.brand}</div>
            {opp.selectionReason && (
              <div style={{ fontSize: '0.78rem', color: '#9ca3af', marginTop: '4px', fontStyle: 'italic' }}>
                {opp.selectionReason}
              </div>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Badge color="gold">{formatCents(opp.campaign.estimatedCompensationCents)}</Badge>
          {opp.campaign.compensationType === 'flat_fee' && <Badge color="emerald">💵 Cash</Badge>}
          {opp.campaign.compensationType === 'product_credit' && <Badge color="violet">🎁 Credit</Badge>}
          {opp.campaign.compensationType === 'revenue_share_estimate' && <Badge color="copper">📈 Rev-share</Badge>}
          <Badge color="violet">{formatMinutes(opp.campaign.estimatedTotalMinutes)}</Badge>
          {isApproved && <Badge color="emerald">✓ Approved</Badge>}
          {opp.approvedAt && opp.contentEditedAfterApproval && <Badge color="copper">Re-approval needed</Badge>}
        </div>
      </div>
    </Card>
  )
}
