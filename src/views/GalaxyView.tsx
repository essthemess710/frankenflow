import { useState } from 'react'
import type { AppTab } from '../types'

// ============================================================
// Creator Galaxy — Brand-led landing + fully interactive map
//
// NEON PNG geometry (measured with Pillow/numpy, 1536×1024 canvas):
//   Full content:   x=179–1360, y=128–838
//   Mascot-only:    x=368–1190, y=128–665  (822×537px)
//   Wordmark-only:  x=179–1360, y=674–838  (1181×164px)
//
// Rendering: overflow:hidden container at content size,
//   <img> scaled to full canvas with negative margin trim.
//   No blend mode, no filter — genuine alpha transparency.
// ============================================================

// ── Orbital status types ───────────────────────────────────
type OrbitalStatus = 'active' | 'preview' | 'coming-soon'

type OrbitalDef = {
  id: string
  label: string
  icon: string
  status: OrbitalStatus
  targetTab?: AppTab
  angle: number          // degrees, 0 = right/east
  purpose: string        // one-line description
  capabilities: string[] // what exists now
  comingSoon?: string[]  // future additions (for preview/coming-soon)
}

const ORBITALS: OrbitalDef[] = [
  {
    id: 'research',
    label: 'Research',
    icon: '🔍',
    status: 'active',
    targetTab: 'opportunities',
    angle: 0,
    purpose: 'Inspect the evidence behind every campaign decision.',
    capabilities: [
      'Opportunity DNA — purchase evidence, dates, costs',
      'Evidence-based eligibility analysis',
      'Per-campaign reasons, warnings, and blockers',
      'Filter by eligible, selected, or all opportunities',
    ],
  },
  {
    id: 'receipts',
    label: 'Receipts',
    icon: '🧾',
    status: 'active',
    targetTab: 'receipts',
    angle: 45,
    purpose: 'Import purchase receipts to prove product ownership.',
    capabilities: [
      'CSV and free-text receipt import',
      'Automatic product matching across campaigns',
      'Duplicate receipt detection',
      'Purchase date and cost tracking',
    ],
  },
  {
    id: 'platforms',
    label: 'Platforms',
    icon: '📱',
    status: 'preview',
    targetTab: 'campaigns',
    angle: 90,
    purpose: 'Platform requirements for each campaign content task.',
    capabilities: [
      'Per-campaign platform targets (Instagram, YouTube, Blog, etc.)',
      'Content type requirements (video, photo, post)',
      'Task duration estimates per platform',
    ],
    comingSoon: [
      'Platform-specific export formatting',
      'Cross-platform scheduling coordination',
      'Platform account linking',
    ],
  },
  {
    id: 'calendar',
    label: 'Calendar',
    icon: '📅',
    status: 'active',
    targetTab: 'export',
    angle: 135,
    purpose: 'Export your optimised content schedule as a calendar file.',
    capabilities: [
      'ICS calendar file generation (.ics)',
      'Campaign deadline events with task descriptions',
      'Compatible with Google Calendar, Apple Calendar, Outlook',
      'One-week lead time before campaign expiry',
    ],
  },
  {
    id: 'compliance',
    label: 'Compliance',
    icon: '✓',
    status: 'active',
    targetTab: 'opportunities',
    angle: 180,
    purpose: 'Evidence-based eligibility rules with transparent reasoning.',
    capabilities: [
      'Deterministic eligibility rules — no guesswork',
      'Human approval required before any export',
      'Re-approval enforced when drafts are edited',
      'Compensation is never guaranteed income',
      'Purchase ≠ product usage or satisfaction',
      'All decisions inspectable and explainable',
    ],
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: '💰',
    status: 'active',
    targetTab: 'dashboard',
    angle: 225,
    purpose: 'Accurate compensation breakdown by type and opportunity value.',
    capabilities: [
      'Cash fees, product credits, and revenue-share separated',
      'Integer-cent arithmetic — no floating-point errors',
      'Net value calculation per opportunity',
      'Time-budget optimizer ranks by real value',
      'Deferred opportunity explanations',
    ],
  },
  {
    id: 'media',
    label: 'Media',
    icon: '🎬',
    status: 'active',
    targetTab: 'opportunities',
    angle: 270,
    purpose: 'Draft, review, approve, and export your content packages.',
    capabilities: [
      'Per-opportunity content draft editor',
      'Human approval workflow with timestamps',
      'Edit-after-approval re-approval enforcement',
      'Full content package export (JSON)',
      'Calendar export of approved campaigns',
    ],
  },
  {
    id: 'campaigns',
    label: 'Campaigns',
    icon: '📡',
    status: 'active',
    targetTab: 'campaigns',
    angle: 315,
    purpose: 'Browse available brand campaigns and their requirements.',
    capabilities: [
      '15 demonstration campaigns with full detail',
      'Compensation, type, and time estimates',
      'Required evidence and content tasks',
      'Exclusivity conflict information',
      'Campaign expiry dates',
    ],
  },
]

// Status visual config
const STATUS_CONFIG: Record<OrbitalStatus, {
  bg: string; border: string; labelColor: string
  badgeBg: string; badgeText: string; badgeLabel: string
  glow: string
}> = {
  'active': {
    bg: 'linear-gradient(135deg, #a3e635 0%, #65a30d 100%)',
    border: 'rgba(163, 230, 53, 0.8)',
    labelColor: '#1a1f3a',
    badgeBg: 'rgba(163, 230, 53, 0.2)',
    badgeText: '#a3e635',
    badgeLabel: 'Active',
    glow: '0 0 28px rgba(163, 230, 53, 0.5), 0 4px 16px rgba(0,0,0,0.4)',
  },
  'preview': {
    bg: 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
    border: 'rgba(167, 139, 250, 0.8)',
    labelColor: '#fff',
    badgeBg: 'rgba(167, 139, 250, 0.2)',
    badgeText: '#a78bfa',
    badgeLabel: 'Preview',
    glow: '0 0 28px rgba(167, 139, 250, 0.5), 0 4px 16px rgba(0,0,0,0.4)',
  },
  'coming-soon': {
    bg: 'rgba(45, 53, 97, 0.9)',
    border: 'rgba(100, 116, 139, 0.5)',
    labelColor: '#94a3b8',
    badgeBg: 'rgba(100, 116, 139, 0.15)',
    badgeText: '#94a3b8',
    badgeLabel: 'Soon',
    glow: '0 2px 8px rgba(0,0,0,0.3)',
  },
}

// ── Neon PNG crop components ───────────────────────────────
// Mascot only: x=368–1190, y=128–665 in 1536×1024 canvas
function NeonMascot({ contentHeight, style }: { contentHeight: number; style?: React.CSSProperties }) {
  // scale so mascot content fills contentHeight
  const scale = contentHeight / 537      // 537 = 665-128
  const imgW = scale * 1536
  const imgH = scale * 1024
  const cropL = scale * 368             // left edge of mascot in source
  const cropT = scale * 128             // top edge of mascot in source
  const contentW = scale * 822          // 1190-368 = 822px mascot width
  return (
    <div style={{ width: contentW, height: contentHeight, overflow: 'hidden', flexShrink: 0, ...style }}>
      <img
        src="/frankenflow-neon.png"
        alt="FrankenFlow mascot"
        style={{ display: 'block', width: imgW, height: imgH, marginLeft: -cropL, marginTop: -cropT }}
      />
    </div>
  )
}

// Full wordmark: x=179–1360, y=674–838 in 1536×1024 canvas
function NeonWordmark({ contentHeight, style }: { contentHeight: number; style?: React.CSSProperties }) {
  const scale = contentHeight / 164      // 164 = 838-674
  const imgW = scale * 1536
  const imgH = scale * 1024
  const cropL = scale * 179
  const cropT = scale * 674
  const contentW = scale * 1181         // 1360-179
  return (
    <div style={{ width: contentW, height: contentHeight, overflow: 'hidden', flexShrink: 0, ...style }}>
      <img
        src="/frankenflow-neon.png"
        alt="FrankenFlow"
        style={{ display: 'block', width: imgW, height: imgH, marginLeft: -cropL, marginTop: -cropT }}
      />
    </div>
  )
}

// ── Types ──────────────────────────────────────────────────
type Props = {
  onNavigate: (tab: AppTab) => void
  onViewMissionQueue: () => void
  hasData: boolean
}

const VALUE_PROPS = [
  { icon: '🧾', text: 'Receipts you already own' },
  { icon: '🔬', text: 'Evidence-based eligibility' },
  { icon: '⚡', text: 'Exact time-budget optimiser' },
  { icon: '🔒', text: 'All data stays local' },
  { icon: '🆓', text: 'Free — no subscriptions' },
]

// ── Main component ─────────────────────────────────────────
export function GalaxyView({ onNavigate, onViewMissionQueue, hasData }: Props) {
  const preferListView = window.innerWidth < 640
  const [view, setView] = useState<'orbital' | 'list'>(preferListView ? 'list' : 'orbital')
  const [openPanel, setOpenPanel] = useState<string | null>(null)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function handleOrbitalClick(orb: OrbitalDef) {
    if (orb.status === 'active' && orb.targetTab) {
      onNavigate(orb.targetTab)
    } else {
      // Preview and coming-soon open info panel
      setOpenPanel(openPanel === orb.id ? null : orb.id)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>

      {/* ═══════════════════════════════════════════════════
          HERO — mascot focal point, copy, CTAs
      ═══════════════════════════════════════════════════ */}
      <section
        aria-label="FrankenFlow introduction"
        className="hero-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '300px 1fr',
          alignItems: 'stretch',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          background: 'linear-gradient(135deg, #0d1130 0%, #1a1f3a 60%, #2d1f4a 100%)',
          marginBottom: '24px',
          minHeight: '340px',
        }}
      >
        {/* Left — mascot panel */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(160deg, #130d2e 0%, #1e1040 100%)',
          borderRight: '1px solid rgba(139, 92, 246, 0.2)',
          padding: '24px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 55%, rgba(109,40,217,0.4) 0%, transparent 65%)',
            pointerEvents: 'none',
          }} />
          <div aria-hidden="true" style={{
            position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
            width: '220px', height: '70px',
            background: 'radial-gradient(ellipse, rgba(163,230,53,0.2) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          {/*
            Mascot: source x=368–1190, y=128–665 (822×537px).
            NeonMascot at 260px content height → shows complete Frankenstein head,
            bolts, orbit ring, sparkle — no clipping.
          */}
          <NeonMascot
            contentHeight={260}
            style={{
              position: 'relative',
              zIndex: 1,
              animation: prefersReducedMotion ? 'none' : 'mascotFloat 4s ease-in-out infinite',
            }}
          />
        </div>

        {/* Right — copy panel */}
        <div style={{ padding: '32px 32px 32px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0' }}>

          {/* Who it's for */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '4px 12px', borderRadius: '20px', alignSelf: 'flex-start',
            background: 'rgba(163, 230, 53, 0.1)', border: '1px solid rgba(163, 230, 53, 0.3)',
            fontSize: '0.72rem', fontWeight: 700, color: '#a3e635',
            letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '14px',
          }}>
            <span>🎬</span> For creators who already buy the products
          </div>

          {/* Supporting headline */}
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            fontWeight: 600,
            color: '#a3e635',
            marginBottom: '6px',
            letterSpacing: '-0.01em',
          }}>
            Turn everyday purchases into creator opportunities.
          </p>

          {/* Core product question */}
          <h1 style={{
            fontSize: 'clamp(1.4rem, 3vw, 2.1rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: '14px',
            letterSpacing: '-0.03em',
          }}>
            <span style={{ color: '#f3f4f6' }}>What's the most valuable</span>
            <br />
            <span style={{
              background: 'linear-gradient(90deg, #a78bfa 0%, #34d399 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              use of your time today?
            </span>
          </h1>

          <p style={{ color: '#d1d5db', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '6px', maxWidth: '400px' }}>
            FrankenFlow checks the receipts you already have, identifies which brand campaigns you qualify for, and builds an exact schedule ranked by real value.
          </p>
          <p style={{ color: '#9ca3af', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: '18px', maxWidth: '400px' }}>
            No guessing. No gatekeeping. All reasoning visible. Every decision explained.
          </p>

          {/* Value props */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
            {VALUE_PROPS.map(vp => (
              <span key={vp.text} style={{
                display: 'inline-flex', alignItems: 'center', gap: '4px',
                padding: '3px 9px', borderRadius: '12px', whiteSpace: 'nowrap',
                background: 'rgba(45, 53, 97, 0.7)', border: '1px solid rgba(139, 92, 246, 0.2)',
                fontSize: '0.75rem', color: '#d1d5db',
              }}>
                <span role="img" aria-hidden="true">{vp.icon}</span> {vp.text}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              onClick={onViewMissionQueue}
              style={{
                padding: '12px 28px', borderRadius: '28px', border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg, #a3e635, #84cc16)',
                color: '#0d1130', fontWeight: 800, fontSize: '0.95rem',
                letterSpacing: '-0.01em',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                boxShadow: '0 4px 20px rgba(163, 230, 53, 0.35)',
              }}
              onMouseEnter={e => { if (!prefersReducedMotion) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(163,230,53,0.5)' } }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 20px rgba(163,230,53,0.35)' }}
            >
              ⚡ Try the demo — 30 seconds
            </button>
            {hasData && (
              <button
                onClick={onViewMissionQueue}
                style={{
                  padding: '12px 22px', borderRadius: '28px', cursor: 'pointer',
                  background: 'rgba(139, 92, 246, 0.15)', color: '#d4a5ff',
                  fontWeight: 600, fontSize: '0.9rem',
                  border: '1px solid rgba(139, 92, 246, 0.4)',
                  transition: 'background 0.15s ease',
                }}
              >
                → Continue to Mission Control
              </button>
            )}
          </div>
          {!hasData && (
            <div style={{ marginTop: '8px', fontSize: '0.73rem', color: '#6b7280' }}>
              Loads 15 fictional campaigns &amp; 10 demo receipts. All data stays in your browser.
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          HOW IT WORKS — 3 steps, first-time visitors only
      ═══════════════════════════════════════════════════ */}
      {!hasData && (
        <section
          aria-label="How FrankenFlow works"
          className="steps-grid"
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px', marginBottom: '24px',
          }}
        >
          {([
            { n: '1', icon: '🧾', tab: 'receipts'  as AppTab, label: 'Upload receipts',     desc: 'Import purchase receipts as text or CSV. The engine matches products to active campaigns.' },
            { n: '2', icon: '⚡', tab: 'dashboard' as AppTab, label: 'Run the optimiser',   desc: 'Set your available time. The optimiser selects the highest-value campaigns that fit your schedule exactly.' },
            { n: '3', icon: '📦', tab: 'export'    as AppTab, label: 'Approve & export',    desc: 'Review each selection, approve your content draft, then export the full package. No auto-publishing.' },
          ] as const).map(step => (
            <button
              key={step.n} onClick={() => onNavigate(step.tab)}
              style={{
                textAlign: 'left', padding: '20px', borderRadius: '14px', cursor: 'pointer',
                background: 'rgba(26, 31, 58, 0.8)', border: '1px solid rgba(139, 92, 246, 0.2)',
                display: 'flex', flexDirection: 'column', gap: '10px',
                transition: 'border-color 0.15s ease, background 0.15s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(163,230,53,0.4)'; e.currentTarget.style.background = 'rgba(26,31,58,1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(139,92,246,0.2)'; e.currentTarget.style.background = 'rgba(26,31,58,0.8)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{
                  width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(139, 92, 246, 0.3)', fontSize: '0.78rem', fontWeight: 800, color: '#d4a5ff',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>{step.n}</span>
                <span style={{ fontSize: '1.4rem' }} role="img" aria-hidden="true">{step.icon}</span>
              </div>
              <div style={{ fontWeight: 700, color: '#f3f4f6', fontSize: '0.95rem' }}>{step.label}</div>
              <div style={{ fontSize: '0.8rem', color: '#9ca3af', lineHeight: 1.5 }}>{step.desc}</div>
            </button>
          ))}
        </section>
      )}

      {/* ═══════════════════════════════════════════════════
          GALAXY MAP — header + status legend + toggle
      ═══════════════════════════════════════════════════ */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '12px', marginBottom: '12px',
      }}>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#d4a5ff', margin: '0 0 6px 0' }}>
            🌌 Creator Galaxy Map
          </h2>
          {/* Status legend */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {(['active', 'preview', 'coming-soon'] as OrbitalStatus[]).map(s => (
              <span key={s} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.72rem' }}>
                <span style={{
                  width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0,
                  background: s === 'active' ? '#a3e635' : s === 'preview' ? '#a78bfa' : '#64748b',
                  boxShadow: s === 'active' ? '0 0 6px #a3e635' : s === 'preview' ? '0 0 6px #a78bfa' : 'none',
                }} />
                <span style={{ color: s === 'active' ? '#a3e635' : s === 'preview' ? '#a78bfa' : '#64748b' }}>
                  {STATUS_CONFIG[s].badgeLabel}
                </span>
              </span>
            ))}
            <span style={{ fontSize: '0.72rem', color: '#6b7280' }}>· Click any node to explore</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={onViewMissionQueue}
            style={{
              padding: '8px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg, #a3e635, #84cc16)',
              color: '#1a1f3a', fontWeight: 700, fontSize: '0.85rem',
            }}
          >⚡ Mission Control</button>
          <button
            onClick={() => setView(view === 'orbital' ? 'list' : 'orbital')}
            style={{
              padding: '8px 16px', borderRadius: '20px', cursor: 'pointer',
              background: 'rgba(26, 31, 58, 0.9)', color: '#d1d5db',
              fontWeight: 500, fontSize: '0.82rem',
              border: '1px solid rgba(212, 165, 255, 0.3)',
            }}
          >{view === 'orbital' ? '☰ List' : '🌌 Orbital'}</button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          ORBITAL VIEW
      ═══════════════════════════════════════════════════ */}
      {view === 'orbital' && (
        <div style={{
          position: 'relative', width: '100%', maxWidth: '1000px', height: '700px',
          margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {/* Starfield */}
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.4 }} aria-hidden="true">
            {[...Array(60)].map((_, i) => (
              <circle key={i}
                cx={`${((i * 137.508) % 100).toFixed(1)}%`}
                cy={`${((i * 97.3) % 100).toFixed(1)}%`}
                r={((i % 3) + 0.5).toFixed(1)}
                fill={i % 3 === 0 ? '#fcd34d' : '#d4a5ff'}
              />
            ))}
          </svg>
          {/* Orbital paths */}
          <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 500 500" aria-hidden="true">
            <ellipse cx="250" cy="250" rx="210" ry="210" fill="none" stroke="rgba(212,165,255,0.2)" strokeWidth="1.5" strokeDasharray="6 5" />
            <ellipse cx="250" cy="250" rx="150" ry="150" fill="none" stroke="rgba(163,230,53,0.08)" strokeWidth="1" strokeDasharray="3 8" />
          </svg>

          {/* Centre — interactive mascot → Mission Control */}
          <button
            onClick={onViewMissionQueue}
            aria-label="Mission Control — tap to open"
            title="Mission Control"
            style={{
              position: 'absolute', zIndex: 10,
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              borderRadius: '50%',
              filter: 'drop-shadow(0 0 18px rgba(139,92,246,0.55)) drop-shadow(0 0 36px rgba(163,230,53,0.15))',
              transition: prefersReducedMotion ? 'none' : 'filter 0.2s ease, transform 0.2s ease',
            }}
            onMouseEnter={e => { if (!prefersReducedMotion) { e.currentTarget.style.filter = 'drop-shadow(0 0 28px rgba(163,230,53,0.7)) drop-shadow(0 0 50px rgba(139,92,246,0.4))'; e.currentTarget.style.transform = 'scale(1.08)' } }}
            onMouseLeave={e => { e.currentTarget.style.filter = 'drop-shadow(0 0 18px rgba(139,92,246,0.55)) drop-shadow(0 0 36px rgba(163,230,53,0.15))'; e.currentTarget.style.transform = '' }}
          >
            <NeonMascot contentHeight={130} />
          </button>

          {/* Orbital nodes */}
          {ORBITALS.map(orb => {
            const cfg = STATUS_CONFIG[orb.status]
            const radius = 210
            const rad = (orb.angle * Math.PI) / 180
            const x = Math.cos(rad) * radius
            const y = Math.sin(rad) * radius
            const isOpen = openPanel === orb.id

            return (
              <button
                key={orb.id}
                onClick={() => handleOrbitalClick(orb)}
                aria-label={`${orb.label} — ${cfg.badgeLabel}`}
                aria-expanded={orb.status !== 'active' ? isOpen : undefined}
                style={{
                  position: 'absolute',
                  width: '108px', height: '108px', borderRadius: '50%',
                  background: cfg.bg,
                  border: `2px solid ${cfg.border}`,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                  transform: `translate(${x}px, ${y}px)`,
                  transition: prefersReducedMotion ? 'none' : 'transform 0.2s ease, box-shadow 0.2s ease',
                  boxShadow: isOpen ? cfg.glow.replace('0.5)', '0.9)') : cfg.glow,
                  zIndex: 5,
                  outline: isOpen ? `2px solid ${cfg.border}` : 'none',
                  outlineOffset: '3px',
                }}
                onMouseEnter={e => { if (!prefersReducedMotion) e.currentTarget.style.transform = `translate(${x}px, ${y}px) scale(1.12)` }}
                onMouseLeave={e => { if (!prefersReducedMotion) e.currentTarget.style.transform = `translate(${x}px, ${y}px) scale(1)` }}
              >
                <div style={{ fontSize: '1.9rem', lineHeight: 1 }}>{orb.icon}</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: cfg.labelColor, marginTop: '5px', textAlign: 'center', lineHeight: 1.2 }}>{orb.label}</div>
                <div style={{
                  fontSize: '0.58rem', fontWeight: 600, marginTop: '3px',
                  padding: '1px 5px', borderRadius: '6px',
                  background: cfg.badgeBg, color: cfg.badgeText,
                }}>
                  {cfg.badgeLabel}
                </div>
              </button>
            )
          })}

          {/* Info panel for clicked preview/coming-soon orbitals */}
          {openPanel && (() => {
            const orb = ORBITALS.find(o => o.id === openPanel)
            if (!orb) return null
            const cfg = STATUS_CONFIG[orb.status]
            return (
              <div
                role="dialog"
                aria-label={`${orb.label} module information`}
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 'min(560px, 92%)',
                  borderRadius: '16px',
                  background: 'rgba(13, 17, 48, 0.97)',
                  border: `1px solid ${cfg.border}`,
                  padding: '20px 22px',
                  zIndex: 20,
                  boxShadow: `0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px ${cfg.border}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.6rem' }}>{orb.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, color: '#f3f4f6', fontSize: '1rem' }}>{orb.label}</div>
                      <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '8px', background: cfg.badgeBg, color: cfg.badgeText, fontWeight: 600 }}>
                        {cfg.badgeLabel}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setOpenPanel(null)}
                    aria-label="Close"
                    style={{ background: 'none', border: 'none', color: '#6b7280', fontSize: '1.2rem', cursor: 'pointer', padding: '4px', lineHeight: 1 }}
                  >✕</button>
                </div>
                <p style={{ color: '#d1d5db', fontSize: '0.88rem', marginBottom: '12px', lineHeight: 1.6 }}>
                  {orb.purpose}
                </p>
                {orb.capabilities.length > 0 && (
                  <div style={{ marginBottom: orb.comingSoon ? '12px' : '16px' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#a3e635', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Available now</div>
                    {orb.capabilities.map(c => (
                      <div key={c} style={{ fontSize: '0.82rem', color: '#d1d5db', marginBottom: '4px', display: 'flex', gap: '7px' }}>
                        <span style={{ color: '#a3e635', flexShrink: 0 }}>✓</span> {c}
                      </div>
                    ))}
                  </div>
                )}
                {orb.comingSoon && orb.comingSoon.length > 0 && (
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Coming soon</div>
                    {orb.comingSoon.map(c => (
                      <div key={c} style={{ fontSize: '0.82rem', color: '#9ca3af', marginBottom: '4px', display: 'flex', gap: '7px' }}>
                        <span style={{ color: '#a78bfa', flexShrink: 0 }}>◦</span> {c}
                      </div>
                    ))}
                  </div>
                )}
                {orb.targetTab && (
                  <button
                    onClick={() => { onNavigate(orb.targetTab!); setOpenPanel(null) }}
                    style={{
                      padding: '9px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer',
                      background: orb.status === 'preview'
                        ? 'linear-gradient(135deg, #a78bfa, #7c3aed)'
                        : 'rgba(100,116,139,0.3)',
                      color: '#fff', fontWeight: 600, fontSize: '0.85rem',
                    }}
                  >
                    {orb.status === 'preview' ? `Open ${orb.label} →` : `Explore ${orb.label} →`}
                  </button>
                )}
              </div>
            )
          })()}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
          LIST VIEW (accessible + mobile alternative)
      ═══════════════════════════════════════════════════ */}
      {view === 'list' && (
        <div style={{ maxWidth: '640px', margin: '0 auto', width: '100%' }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {ORBITALS.map(orb => {
              const cfg = STATUS_CONFIG[orb.status]
              const isOpen = openPanel === orb.id
              return (
                <li key={orb.id}>
                  <button
                    onClick={() => handleOrbitalClick(orb)}
                    aria-expanded={orb.status !== 'active' ? isOpen : undefined}
                    style={{
                      width: '100%', padding: '14px 18px', borderRadius: '12px',
                      background: isOpen
                        ? 'rgba(26, 31, 58, 1)'
                        : orb.status === 'active'
                          ? 'linear-gradient(135deg, rgba(163,230,53,0.12), rgba(132,204,22,0.12))'
                          : orb.status === 'preview'
                            ? 'rgba(139, 92, 246, 0.1)'
                            : 'rgba(45,53,97,0.4)',
                      border: `1px solid ${isOpen ? cfg.border : orb.status === 'active' ? 'rgba(163,230,53,0.3)' : orb.status === 'preview' ? 'rgba(139,92,246,0.3)' : 'rgba(100,116,139,0.2)'}`,
                      color: '#f3f4f6', textAlign: 'left', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '14px',
                      transition: 'background 0.15s ease, border-color 0.15s ease',
                    }}
                  >
                    <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{orb.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{orb.label}</span>
                        <span style={{ fontSize: '0.65rem', padding: '1px 6px', borderRadius: '6px', background: cfg.badgeBg, color: cfg.badgeText, fontWeight: 700 }}>
                          {cfg.badgeLabel}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#9ca3af', marginTop: '2px' }}>{orb.purpose}</div>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: orb.status === 'active' ? '#a3e635' : '#a78bfa', flexShrink: 0 }}>
                      {orb.status === 'active' ? '→' : isOpen ? '▲' : '▾'}
                    </div>
                  </button>

                  {/* Inline expansion for preview/coming-soon in list view */}
                  {isOpen && orb.status !== 'active' && (
                    <div style={{
                      margin: '2px 0 0', padding: '14px 18px',
                      borderRadius: '0 0 12px 12px',
                      background: 'rgba(13, 17, 48, 0.9)',
                      border: `1px solid ${cfg.border}`,
                      borderTop: 'none',
                    }}>
                      {orb.capabilities.length > 0 && (
                        <div style={{ marginBottom: orb.comingSoon ? '10px' : '0' }}>
                          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#a3e635', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '5px' }}>Available now</div>
                          {orb.capabilities.map(c => (
                            <div key={c} style={{ fontSize: '0.8rem', color: '#d1d5db', marginBottom: '3px' }}>
                              <span style={{ color: '#a3e635' }}>✓</span> {c}
                            </div>
                          ))}
                        </div>
                      )}
                      {orb.comingSoon && (
                        <div style={{ marginBottom: '10px' }}>
                          <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '5px' }}>Coming soon</div>
                          {orb.comingSoon.map(c => (
                            <div key={c} style={{ fontSize: '0.8rem', color: '#9ca3af', marginBottom: '3px' }}>
                              <span style={{ color: '#a78bfa' }}>◦</span> {c}
                            </div>
                          ))}
                        </div>
                      )}
                      {orb.targetTab && (
                        <button
                          onClick={() => { onNavigate(orb.targetTab!); setOpenPanel(null) }}
                          style={{
                            padding: '7px 16px', borderRadius: '14px', border: 'none', cursor: 'pointer',
                            background: 'linear-gradient(135deg, #a78bfa, #7c3aed)',
                            color: '#fff', fontWeight: 600, fontSize: '0.82rem', marginTop: '4px',
                          }}
                        >Open {orb.label} →</button>
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {/* ── Footer brand lockup ──────────────────────────── */}
      <div style={{ textAlign: 'center', marginTop: '40px', paddingBottom: '8px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '4px',
          padding: '8px 16px 8px 12px', borderRadius: '32px',
          border: '1px solid rgba(139, 92, 246, 0.2)', background: 'rgba(26, 31, 58, 0.5)',
        }}>
          <NeonWordmark contentHeight={36} />
          <div style={{ marginLeft: '8px' }}>
            <div style={{ fontSize: '0.62rem', color: '#6b7280', letterSpacing: '0.08em' }}>YOUR CREATIVE UNIVERSE</div>
          </div>
        </div>
      </div>

    </div>
  )
}
