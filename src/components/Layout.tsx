import React from 'react'
import type { AppTab } from '../types'

// ── NEON logo geometry (measured with Pillow/numpy) ──────────
// frankenflow-neon.png: 1536×1024 canvas, genuine alpha 0–254.
// Content bounding box: x=179–1360, y=128–838 (1181×710px of logo).
// Mascot-only portion: x=179–769 (590px wide).
//
// Rendering technique: overflow:hidden container at content size,
// <img> at full-canvas scale, negative margin to trim transparent padding.
// No blend mode, no filter — transparent PNG works directly on dark navy.
//
// frankenflow-orbit.png: fully opaque, grey BG (#e7e8e9). OG image only.

// Pre-computed scale factors:
//   Header (48px tall content): scale = 48/710
//     img: 103.8 × 69.2px  |  crop: left -12.1px, top -8.7px  |  box: 80 × 48px
//   Full wordmark shown — container 80px wide keeps mascot + "FrankenFlow" text

type NavItem = { id: AppTab; label: string; emoji: string; subtitle: string }

const NAV_ITEMS: NavItem[] = [
  { id: 'galaxy',        label: 'Galaxy',          emoji: '🌌', subtitle: 'Home' },
  { id: 'dashboard',     label: 'Mission Control',  emoji: '⚡', subtitle: 'Optimize your day' },
  { id: 'opportunities', label: 'Opportunities',    emoji: '🔬', subtitle: 'Eligibility & drafts' },
  { id: 'receipts',      label: 'Receipts',         emoji: '🧾', subtitle: 'Upload purchases' },
  { id: 'campaigns',     label: 'Campaigns',        emoji: '📡', subtitle: 'Browse campaigns' },
  { id: 'export',        label: 'Export',           emoji: '📦', subtitle: 'Download packages' },
]

type LayoutProps = {
  activeTab: AppTab
  onTabChange: (tab: AppTab) => void
  children: React.ReactNode
}

export function Layout({ activeTab, onTabChange, children }: LayoutProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

      {/* ── Header ───────────────────────────────────────────── */}
      <header style={{
        background: 'linear-gradient(90deg, #0a0e27 0%, #1a1f3a 100%)',
        borderBottom: '1px solid rgba(139, 92, 246, 0.35)',
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        flexWrap: 'wrap',
        minHeight: '60px',
      }}>

        {/* ── Brand lockup: NEON PNG cropped to content ────────
            Container is 80px wide × 48px tall (the logo content area).
            The full 1536×1024 image renders at 103.8×69.2px inside it;
            negative margins trim the 12.1px left / 8.7px top transparent padding.
            Result: logo content fills the container exactly, no white box.
        */}
        <div style={{
          flexShrink: 0,
          paddingRight: '12px',
          borderRight: '1px solid rgba(139, 92, 246, 0.25)',
          display: 'flex',
          alignItems: 'center',
        }}>
          <div style={{
            width: '80px',
            height: '48px',
            overflow: 'hidden',
            flexShrink: 0,
          }}>
            <img
              src="/frankenflow-neon.png"
              alt="FrankenFlow"
              style={{
                display: 'block',
                width: '103.8px',
                height: '69.2px',
                marginLeft: '-12.1px',
                marginTop: '-8.7px',
                imageRendering: 'auto',
              }}
            />
          </div>
        </div>

        {/* Nav ─────────────────────────────────────────────── */}
        <nav
          style={{ display: 'flex', gap: '2px', flexWrap: 'wrap', flex: 1 }}
          role="navigation"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map(item => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                aria-current={isActive ? 'page' : undefined}
                style={{
                  padding: '6px 13px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#fcd34d' : '#d1d5db',
                  background: isActive ? 'rgba(139, 92, 246, 0.22)' : 'transparent',
                  border: isActive ? '1px solid rgba(139, 92, 246, 0.5)' : '1px solid transparent',
                  transition: 'all 0.15s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1px',
                  boxShadow: isActive ? 'inset 0 -2px 0 #a3e635' : 'none',
                  lineHeight: 1.2,
                }}
              >
                <span>{item.emoji} {item.label}</span>
                <span style={{
                  fontSize: '0.62rem',
                  fontWeight: 400,
                  color: isActive ? '#a3e635' : '#6b7280',
                  letterSpacing: '0.02em',
                }}>
                  {item.subtitle}
                </span>
              </button>
            )
          })}
        </nav>
      </header>

      {/* ── Main content ─────────────────────────────────────── */}
      <main
        className="main-content"
        style={{ flex: 1, padding: '32px 24px', maxWidth: '1400px', width: '100%', margin: '0 auto' }}
      >
        {children}
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid rgba(139, 92, 246, 0.2)',
        padding: '10px 24px',
        textAlign: 'center',
        fontSize: '0.72rem',
        color: '#6b7280',
      }}>
        FrankenFlow — Kiroween 2026 · All data local · Estimated compensation is not guaranteed income ·
        A purchase does not prove product usage or satisfaction
      </footer>

    </div>
  )
}
