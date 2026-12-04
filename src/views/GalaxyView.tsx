import { useState } from 'react'
import type { AppTab } from '../types'

// ============================================================
// Creator Galaxy — Orbital Navigation
// Deep midnight navy, soft lavender, electric lime-green accents
// Eight navigation nodes orbit around the creator (center)
// ============================================================

type OrbitalNode = {
  id: string
  label: string
  icon: string
  implemented: boolean
  targetTab?: AppTab
  angle: number // degrees, 0 = right/east
}

const NODES: OrbitalNode[] = [
  { id: 'research', label: 'Research', icon: '🔍', implemented: false, angle: 0 },
  { id: 'receipts', label: 'Receipts', icon: '🧾', implemented: true, targetTab: 'receipts', angle: 45 },
  { id: 'platforms', label: 'Platforms', icon: '📱', implemented: false, angle: 90 },
  { id: 'calendar', label: 'Calendar', icon: '📅', implemented: false, angle: 135 },
  { id: 'compliance', label: 'Compliance', icon: '✓', implemented: false, angle: 180 },
  { id: 'finance', label: 'Finance', icon: '💰', implemented: false, angle: 225 },
  { id: 'media', label: 'Media', icon: '🎬', implemented: false, angle: 270 },
  { id: 'campaigns', label: 'Campaigns', icon: '📡', implemented: true, targetTab: 'campaigns', angle: 315 },
]

type Props = {
  onNavigate: (tab: AppTab) => void
  onViewMissionQueue: () => void
}

export function GalaxyView({ onNavigate, onViewMissionQueue }: Props) {
  const [view, setView] = useState<'orbital' | 'list'>('orbital')
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function handleNodeClick(node: OrbitalNode) {
    if (node.implemented && node.targetTab) {
      onNavigate(node.targetTab)
    }
  }

  return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#d4a5ff', marginBottom: '8px', letterSpacing: '-0.02em' }}>
          Creator Galaxy
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '0.9rem', maxWidth: '600px', margin: '0 auto 16px' }}>
          Navigate your creative universe. You are the center. Everything orbits around you.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={onViewMissionQueue}
            style={{
              padding: '10px 24px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #a3e635, #84cc16)',
              color: '#1a1f3a',
              fontWeight: 700,
              fontSize: '0.9rem',
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.15s ease',
            }}
          >
            ⚡ Go to Mission Control
          </button>
          <button
            onClick={() => setView(view === 'orbital' ? 'list' : 'orbital')}
            style={{
              padding: '10px 20px',
              borderRadius: '20px',
              background: 'rgba(26, 31, 58, 0.9)',
              color: '#d1d5db',
              fontWeight: 500,
              fontSize: '0.85rem',
              border: '1px solid rgba(212, 165, 255, 0.3)',
              cursor: 'pointer',
            }}
          >
            {view === 'orbital' ? '☰ List View' : '🌌 Galaxy View'}
          </button>
        </div>
      </div>

      {/* Orbital View */}
      {view === 'orbital' && (
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: '800px',
          height: '600px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Starfield background */}
          <svg
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.3 }}
            aria-hidden="true"
          >
            {[...Array(50)].map((_, i) => {
              const x = Math.random() * 100
              const y = Math.random() * 100
              const r = Math.random() * 1.5 + 0.5
              return <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} fill="#d4a5ff" />
            })}
          </svg>

          {/* Orbital path */}
          <svg
            style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}
            viewBox="0 0 400 400"
            aria-hidden="true"
          >
            <ellipse cx="200" cy="200" rx="160" ry="160" fill="none" stroke="rgba(212, 165, 255, 0.15)" strokeWidth="1" strokeDasharray="4 4" />
          </svg>

          {/* Creator Center */}
          <div style={{
            position: 'absolute',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #fbbf24, #d97706)',
            border: '3px solid rgba(212, 165, 255, 0.4)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 40px rgba(251, 191, 36, 0.4)',
            zIndex: 10,
          }}>
            <div style={{ fontSize: '2rem' }}>⭐</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1a1f3a', marginTop: '4px' }}>YOU</div>
          </div>

          {/* Orbital Nodes */}
          {NODES.map(node => {
            const orbitRadius = 160
            const angleRad = (node.angle * Math.PI) / 180
            const x = Math.cos(angleRad) * orbitRadius
            const y = Math.sin(angleRad) * orbitRadius

            return (
              <button
                key={node.id}
                onClick={() => handleNodeClick(node)}
                disabled={!node.implemented}
                aria-label={`${node.label}${node.implemented ? '' : ' (planned)'}`}
                style={{
                  position: 'absolute',
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: node.implemented
                    ? 'linear-gradient(135deg, #a3e635, #84cc16)'
                    : 'rgba(45, 53, 97, 0.9)',
                  border: node.implemented
                    ? '2px solid rgba(163, 230, 53, 0.6)'
                    : '2px solid rgba(212, 165, 255, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: node.implemented ? 'pointer' : 'not-allowed',
                  opacity: node.implemented ? 1 : 0.6,
                  transform: `translate(${x}px, ${y}px)`,
                  transition: prefersReducedMotion ? 'none' : 'transform 0.2s ease, box-shadow 0.2s ease',
                  boxShadow: node.implemented ? '0 0 20px rgba(163, 230, 53, 0.3)' : 'none',
                  zIndex: 5,
                }}
                onMouseEnter={e => !prefersReducedMotion && node.implemented && (e.currentTarget.style.transform = `translate(${x}px, ${y}px) scale(1.1)`)}
                onMouseLeave={e => !prefersReducedMotion && (e.currentTarget.style.transform = `translate(${x}px, ${y}px) scale(1)`)}
              >
                <div style={{ fontSize: '1.8rem' }}>{node.icon}</div>
                <div style={{
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  color: node.implemented ? '#1a1f3a' : '#9ca3af',
                  marginTop: '4px',
                  textAlign: 'center',
                }}>{node.label}</div>
                {!node.implemented && (
                  <div style={{ fontSize: '0.6rem', color: '#6b7280', marginTop: '2px' }}>Planned</div>
                )}
              </button>
            )
          })}
        </div>
      )}

      {/* List View (accessible alternative) */}
      {view === 'list' && (
        <div style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {NODES.map(node => (
              <li key={node.id}>
                <button
                  onClick={() => handleNodeClick(node)}
                  disabled={!node.implemented}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    borderRadius: '12px',
                    background: node.implemented
                      ? 'linear-gradient(135deg, rgba(163, 230, 53, 0.15), rgba(132, 204, 22, 0.15))'
                      : 'rgba(45, 53, 97, 0.5)',
                    border: node.implemented
                      ? '1px solid rgba(163, 230, 53, 0.4)'
                      : '1px solid rgba(212, 165, 255, 0.2)',
                    color: '#f3f4f6',
                    textAlign: 'left',
                    cursor: node.implemented ? 'pointer' : 'not-allowed',
                    opacity: node.implemented ? 1 : 0.6,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <div style={{ fontSize: '1.5rem' }}>{node.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{node.label}</div>
                    {!node.implemented && (
                      <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '2px' }}>Planned for future release</div>
                    )}
                  </div>
                  {node.implemented && (
                    <div style={{ fontSize: '0.8rem', color: '#a3e635' }}>→</div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Logo placeholder */}
      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
          🧬 FrankenFlow — Your creative universe
        </div>
      </div>
    </div>
  )
}
