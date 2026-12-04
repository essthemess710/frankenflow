import { useState } from 'react'
import type { AppTab } from '../types'

// ============================================================
// Creator Galaxy — Brand-led landing page
// NEON PNG (frankenflow-neon.png): genuine transparency, used throughout.
// Cropping technique: overflow:hidden container at content size,
// <img> at full-canvas scale, negative margins trim transparent padding.
// No blend mode. No filter.
//
// NEON canvas: 1536×1024. Content box: x=179–1360, y=128–838.
// Mascot-only: x=179–769 (590px wide portion).
//
// Scale table (content height → full-image dimensions → crop offsets):
//   240px tall: img=519.2×346.1px  left=-60.5  top=-43.3  mascot_w=199px
//   120px tall: img=259.6×173.1px  left=-30.3  top=-21.6  mascot_w=100px
//    40px tall: img= 86.5×  57.7px left=-10.1  top= -7.2  wordmark_w= 66px
// ============================================================

type OrbitalNode = {
  id: string
  label: string
  icon: string
  implemented: boolean
  targetTab?: AppTab
  angle: number
}

const NODES: OrbitalNode[] = [
  { id: 'research',   label: 'Research',   icon: '🔍', implemented: false, angle: 0 },
  { id: 'receipts',   label: 'Receipts',   icon: '🧾', implemented: true,  targetTab: 'receipts',  angle: 45 },
  { id: 'platforms',  label: 'Platforms',  icon: '📱', implemented: false, angle: 90 },
  { id: 'calendar',   label: 'Calendar',   icon: '📅', implemented: false, angle: 135 },
  { id: 'compliance', label: 'Compliance', icon: '✓',  implemented: false, angle: 180 },
  { id: 'finance',    label: 'Finance',    icon: '💰', implemented: false, angle: 225 },
  { id: 'media',      label: 'Media',      icon: '🎬', implemented: false, angle: 270 },
  { id: 'campaigns',  label: 'Campaigns',  icon: '📡', implemented: true,  targetTab: 'campaigns', angle: 315 },
]

const VALUE_PROPS = [
  { icon: '🧾', text: 'Receipts you already own' },
  { icon: '🔬', text: 'Evidence-based eligibility' },
  { icon: '⚡', text: 'Exact time-budget optimiser' },
  { icon: '🔒', text: 'All data stays local' },
  { icon: '🆓', text: 'Free — no subscriptions' },
]

// ── Reusable NEON logo crop components ─────────────────────

// Full wordmark (mascot + "FrankenFlow" text) at given content height
function NeonWordmark({ contentHeight, style }: { contentHeight: number; style?: React.CSSProperties }) {
  const scale = contentHeight / 710          // 710px = content height in source
  const imgW  = scale * 1536
  const imgH  = scale * 1024
  const cropL = scale * 179                  // left transparent padding
  const cropT = scale * 128                  // top transparent padding
  const contentW = scale * 1181             // 1181px = content width in source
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

// Mascot-only (left 590/1181 of content) at given content height
function NeonMascot({ contentHeight, style }: { contentHeight: number; style?: React.CSSProperties }) {
  const scale = contentHeight / 710
  const imgW  = scale * 1536
  const imgH  = scale * 1024
  const cropL = scale * 179
  const cropT = scale * 128
  const mascotW = scale * 590               // 590px = mascot portion width in source
  return (
    <div style={{ width: mascotW, height: contentHeight, overflow: 'hidden', flexShrink: 0, ...style }}>
      <img
        src="/frankenflow-neon.png"
        alt="FrankenFlow mascot"
        style={{ display: 'block', width: imgW, height: imgH, marginLeft: -cropL, marginTop: -cropT }}
      />
    </div>
  )
}

// ── Main view ───────────────────────────────────────────────

type Props = {
  onNavigate: (tab: AppTab) => void
  onViewMissionQueue: () => void
  hasData: boolean
}

export function GalaxyView({ onNavigate, onViewMissionQueue, hasData }: Props) {
  const preferListView = window.innerWidth < 640
  const [view, setView] = useState<'orbital' | 'list'>(preferListView ? 'list' : 'orbital')
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function handleNodeClick(node: OrbitalNode) {
    if (node.implemented && node.targetTab) onNavigate(node.targetTab)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>

      {/* ═══════════════════════════════════════════════════
          HERO — mascot left, copy right
          Two columns on desktop, stacks on mobile via .hero-grid CSS class
      ═══════════════════════════════════════════════════ */}
      <section
        aria-label="FrankenFlow introduction"
        className="hero-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr',
          alignItems: 'stretch',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          background: 'linear-gradient(135deg, #0d1130 0%, #1a1f3a 60%, #2d1f4a 100%)',
          marginBottom: '24px',
          minHeight: '360px',
        }}
      >
        {/* Left — mascot panel */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(160deg, #130d2e 0%, #1e1040 100%)',
          borderRight: '1px solid rgba(139, 92, 246, 0.2)',
          padding: '32px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Purple glow behind mascot */}
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 55%, rgba(109,40,217,0.4) 0%, transparent 65%)',
            pointerEvents: 'none',
          }} />
          {/* Green glow at base */}
          <div aria-hidden="true" style={{
            position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
            width: '240px', height: '80px',
            background: 'radial-gradient(ellipse, rgba(163,230,53,0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/*
            NeonMascot: crops the NEON PNG to the mascot-only portion.
            Content height 240px → mascot displays at ~200×240px.
            transparent PNG on dark background — no blend mode needed.
          */}
          <NeonMascot
            contentHeight={240}
            style={{
              position: 'relative',
              zIndex: 1,
              animation: prefersReducedMotion ? 'none' : 'mascotFloat 4s ease-in-out infinite',
            }}
          />
        </div>

        {/* Right — copy panel */}
        <div style={{ padding: '36px 36px 36px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

          {/* Who it's for */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '4px 12px', borderRadius: '20px', alignSelf: 'flex-start',
            background: 'rgba(163, 230, 53, 0.1)', border: '1px solid rgba(163, 230, 53, 0.3)',
            fontSize: '0.72rem', fontWeight: 700, color: '#a3e635',
            letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '16px',
          }}>
            <span>🎬</span> For creators who already buy the products
          </div>

          {/* Core question */}
          <h1 style={{
            fontSize: 'clamp(1.4rem, 2.8vw, 2rem)', fontWeight: 800,
            lineHeight: 1.2, marginBottom: '14px', letterSpacing: '-0.02em',
          }}>
            <span style={{ color: '#f3f4f6' }}>What's the most valuable</span>
            <br />
            <span style={{
              background: 'linear-gradient(90deg, #a78bfa 0%, #34d399 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              use of your time today?
            </span>
          </h1>

          {/* One-sentence description */}
          <p style={{ color: '#d1d5db', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '8px', maxWidth: '420px' }}>
            FrankenFlow checks the receipts you already have, identifies which brand campaigns you qualify for, and builds an exact schedule ranked by real value.
          </p>
          <p style={{ color: '#9ca3af', fontSize: '0.84rem', lineHeight: 1.6, marginBottom: '20px', maxWidth: '420px' }}>
            No guessing. No gatekeeping. All reasoning visible. Every decision explained.
          </p>

          {/* Value props */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '24px' }}>
            {VALUE_PROPS.map(vp => (
              <span key={vp.text} style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                padding: '4px 10px', borderRadius: '14px', whiteSpace: 'nowrap',
                background: 'rgba(45, 53, 97, 0.7)', border: '1px solid rgba(139, 92, 246, 0.2)',
                fontSize: '0.78rem', color: '#d1d5db',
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
                padding: '12px 28px', borderRadius: '28px',
                background: 'linear-gradient(135deg, #a3e635, #84cc16)',
                color: '#0d1130', fontWeight: 800, fontSize: '0.95rem',
                border: 'none', cursor: 'pointer', letterSpacing: '-0.01em',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                boxShadow: '0 4px 20px rgba(163, 230, 53, 0.35)',
              }}
              onMouseEnter={e => {
                if (!prefersReducedMotion) {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 6px 28px rgba(163, 230, 53, 0.5)'
                }
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = ''
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(163, 230, 53, 0.35)'
              }}
            >
              ⚡ Try the demo — 30 seconds
            </button>
            {hasData && (
              <button
                onClick={onViewMissionQueue}
                style={{
                  padding: '12px 22px', borderRadius: '28px',
                  background: 'rgba(139, 92, 246, 0.15)', color: '#d4a5ff',
                  fontWeight: 600, fontSize: '0.9rem',
                  border: '1px solid rgba(139, 92, 246, 0.4)', cursor: 'pointer',
                  transition: 'background 0.15s ease',
                }}
              >
                → Continue to Mission Control
              </button>
            )}
          </div>

          {!hasData && (
            <div style={{ marginTop: '10px', fontSize: '0.74rem', color: '#6b7280' }}>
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
            { n: '1', icon: '🧾', tab: 'receipts'  as AppTab, label: 'Upload receipts',
              desc: 'Import your purchase receipts as text or CSV. The engine matches products to active campaigns.' },
            { n: '2', icon: '⚡', tab: 'dashboard' as AppTab, label: 'Run the optimiser',
              desc: 'Set your available time. The optimiser selects the highest-value campaigns that fit your schedule exactly.' },
            { n: '3', icon: '📦', tab: 'export'    as AppTab, label: 'Approve & export',
              desc: 'Review each selection, approve your content draft, then export the full package. No auto-publishing.' },
          ] as const).map(step => (
            <button
              key={step.n}
              onClick={() => onNavigate(step.tab)}
              style={{
                textAlign: 'left', padding: '20px', borderRadius: '14px',
                background: 'rgba(26, 31, 58, 0.8)', border: '1px solid rgba(139, 92, 246, 0.2)',
                cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '10px',
                transition: 'border-color 0.15s ease, background 0.15s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(163, 230, 53, 0.4)'
                e.currentTarget.style.background = 'rgba(26, 31, 58, 1)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.2)'
                e.currentTarget.style.background = 'rgba(26, 31, 58, 0.8)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{
                  width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(139, 92, 246, 0.3)', fontSize: '0.78rem',
                  fontWeight: 800, color: '#d4a5ff',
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
          GALAXY MAP — header row + orbital/list toggle
      ═══════════════════════════════════════════════════ */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '12px', marginBottom: '8px',
      }}>
        <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#d4a5ff', margin: 0 }}>
          🌌 Creator Galaxy Map
        </h2>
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

      {/* ── Orbital Map ───────────────────────────────────── */}
      {view === 'orbital' && (
        <div style={{
          position: 'relative', width: '100%', maxWidth: '1000px', height: '680px',
          margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {/* Starfield */}
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.4 }} aria-hidden="true">
            {[...Array(60)].map((_, i) => (
              <circle key={i} cx={`${Math.random() * 100}%`} cy={`${Math.random() * 100}%`} r={Math.random() * 2 + 0.5} fill={i % 3 === 0 ? '#fcd34d' : '#d4a5ff'} />
            ))}
          </svg>
          {/* Orbital paths */}
          <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 500 500" aria-hidden="true">
            <ellipse cx="250" cy="250" rx="210" ry="210" fill="none" stroke="rgba(212,165,255,0.2)" strokeWidth="1.5" strokeDasharray="6 5" />
            <ellipse cx="250" cy="250" rx="150" ry="150" fill="none" stroke="rgba(163,230,53,0.08)" strokeWidth="1" strokeDasharray="3 8" />
          </svg>

          {/* Creator centre — NEON mascot cropped to 120px content height */}
          <div style={{
            position: 'absolute', zIndex: 10,
            filter: 'drop-shadow(0 0 18px rgba(139,92,246,0.55)) drop-shadow(0 0 36px rgba(163,230,53,0.15))',
          }}>
            <NeonMascot contentHeight={120} />
          </div>

          {/* Orbital nodes */}
          {NODES.map(node => {
            const r = 210
            const rad = (node.angle * Math.PI) / 180
            const x = Math.cos(rad) * r
            const y = Math.sin(rad) * r
            return (
              <button
                key={node.id}
                onClick={() => handleNodeClick(node)}
                disabled={!node.implemented}
                aria-label={`${node.label}${node.implemented ? '' : ' (planned)'}`}
                style={{
                  position: 'absolute', width: '108px', height: '108px', borderRadius: '50%',
                  background: node.implemented ? 'linear-gradient(135deg, #a3e635, #65a30d)' : 'rgba(45,53,97,0.9)',
                  border: node.implemented ? '2px solid rgba(163,230,53,0.7)' : '2px solid rgba(212,165,255,0.3)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  cursor: node.implemented ? 'pointer' : 'not-allowed',
                  opacity: node.implemented ? 1 : 0.55,
                  transform: `translate(${x}px, ${y}px)`,
                  transition: prefersReducedMotion ? 'none' : 'transform 0.2s ease, box-shadow 0.2s ease',
                  boxShadow: node.implemented ? '0 0 24px rgba(163,230,53,0.4), 0 4px 16px rgba(0,0,0,0.4)' : '0 2px 8px rgba(0,0,0,0.3)',
                  zIndex: 5,
                }}
                onMouseEnter={e => !prefersReducedMotion && node.implemented && (e.currentTarget.style.transform = `translate(${x}px, ${y}px) scale(1.12)`)}
                onMouseLeave={e => !prefersReducedMotion && (e.currentTarget.style.transform = `translate(${x}px, ${y}px) scale(1)`)}
              >
                <div style={{ fontSize: '2rem' }}>{node.icon}</div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: node.implemented ? '#1a1f3a' : '#d1d5db', marginTop: '5px', textAlign: 'center' }}>{node.label}</div>
                {!node.implemented && <div style={{ fontSize: '0.64rem', color: '#9ca3af', marginTop: '2px' }}>Planned</div>}
              </button>
            )
          })}
        </div>
      )}

      {/* ── List View ─────────────────────────────────────── */}
      {view === 'list' && (
        <div style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {NODES.map(node => (
              <li key={node.id}>
                <button
                  onClick={() => handleNodeClick(node)}
                  disabled={!node.implemented}
                  style={{
                    width: '100%', padding: '16px 20px', borderRadius: '12px',
                    background: node.implemented ? 'linear-gradient(135deg, rgba(163,230,53,0.15), rgba(132,204,22,0.15))' : 'rgba(45,53,97,0.5)',
                    border: node.implemented ? '1px solid rgba(163,230,53,0.4)' : '1px solid rgba(212,165,255,0.2)',
                    color: '#f3f4f6', textAlign: 'left',
                    cursor: node.implemented ? 'pointer' : 'not-allowed',
                    opacity: node.implemented ? 1 : 0.6,
                    display: 'flex', alignItems: 'center', gap: '16px',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <div style={{ fontSize: '1.5rem' }}>{node.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{node.label}</div>
                    {!node.implemented && <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '2px' }}>Planned for future release</div>}
                  </div>
                  {node.implemented && <div style={{ fontSize: '0.8rem', color: '#a3e635' }}>→</div>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ── Footer brand lockup ───────────────────────────── */}
      <div style={{ textAlign: 'center', marginTop: '40px', paddingBottom: '8px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '4px',
          padding: '8px 16px 8px 12px', borderRadius: '32px',
          border: '1px solid rgba(139, 92, 246, 0.2)', background: 'rgba(26, 31, 58, 0.5)',
        }}>
          {/* Full wordmark at 40px content height */}
          <NeonWordmark contentHeight={40} />
          <div style={{ marginLeft: '6px' }}>
            <div style={{ fontSize: '0.62rem', color: '#6b7280', letterSpacing: '0.08em' }}>YOUR CREATIVE UNIVERSE</div>
          </div>
        </div>
      </div>

    </div>
  )
}
