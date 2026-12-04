import React from 'react'
import type { AppTab } from '../types'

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

        {/* Brand lockup — SVG wordmark, works on dark background natively */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
          paddingRight: '12px',
          borderRight: '1px solid rgba(139, 92, 246, 0.25)',
          cursor: 'default',
        }}>
          {/*
            wordmark.svg is an SVG with transparent background.
            The mascot colours (electric green, purple) work directly on dark navy.
            Text colours are set to white-readable purple shades inside the SVG.
            No blend mode or filter needed.
          */}
          <img
            src="/wordmark.svg"
            alt="FrankenFlow"
            width="200"
            height="50"
            style={{ display: 'block', height: '50px', width: 'auto' }}
          />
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
