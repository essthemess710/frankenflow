import React from 'react'
import type { AppTab } from '../types'

type NavItem = { id: AppTab; label: string; emoji: string }

const NAV_ITEMS: NavItem[] = [
  { id: 'galaxy', label: 'Galaxy', emoji: '🌌' },
  { id: 'dashboard', label: 'Mission Control', emoji: '⚡' },
  { id: 'opportunities', label: 'Opportunities', emoji: '🔬' },
  { id: 'receipts',  label: 'Receipts',       emoji: '🧾' },
  { id: 'campaigns', label: 'Campaigns',       emoji: '📡' },
  { id: 'export',   label: 'Export',          emoji: '📦' },
]

type LayoutProps = {
  activeTab: AppTab
  onTabChange: (tab: AppTab) => void
  children: React.ReactNode
}

export function Layout({ activeTab, onTabChange, children }: LayoutProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(90deg, #0a0e27 0%, #1a1f3a 100%)',
        borderBottom: '1px solid rgba(139, 92, 246, 0.3)',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
          <span style={{ fontSize: '1.6rem', lineHeight: 1 }}>⚡</span>
          <div>
            <div style={{
              fontSize: '1.3rem',
              fontWeight: 700,
              background: 'linear-gradient(90deg, #a78bfa, #34d399)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.02em',
            }}>
              FrankenFlow
            </div>
            <div style={{ fontSize: '0.76rem', color: '#9ca3af', letterSpacing: '0.08em' }}>
              STITCH THE PIECES · ILLUMINATE THE OPPORTUNITIES
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }} role="navigation" aria-label="Main navigation">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              aria-current={activeTab === item.id ? 'page' : undefined}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: activeTab === item.id ? 600 : 500,
                color: activeTab === item.id ? '#fcd34d' : '#d1d5db',
                background: activeTab === item.id
                  ? 'rgba(139, 92, 246, 0.2)'
                  : 'transparent',
                border: activeTab === item.id
                  ? '1px solid rgba(139, 92, 246, 0.5)'
                  : '1px solid transparent',
                transition: 'all 0.15s ease',
              }}
            >
              {item.emoji} {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main content */}
      <main style={{ flex: 1, padding: '32px 24px', maxWidth: '1400px', width: '100%', margin: '0 auto' }}>
        {children}
      </main>

      {/* Footer */}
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
