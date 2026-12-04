import React from 'react'

type CardProps = {
  children: React.ReactNode
  style?: React.CSSProperties
  glow?: 'violet' | 'emerald' | 'gold' | 'copper' | 'none'
  onClick?: () => void
  role?: string
  'aria-label'?: string
}

const GLOW_COLORS = {
  violet: 'rgba(139, 92, 246, 0.25)',
  emerald: 'rgba(16, 185, 129, 0.25)',
  gold: 'rgba(251, 191, 36, 0.25)',
  copper: 'rgba(217, 119, 6, 0.25)',
  none: 'transparent',
}

const BORDER_COLORS = {
  violet: 'rgba(139, 92, 246, 0.4)',
  emerald: 'rgba(16, 185, 129, 0.4)',
  gold: 'rgba(251, 191, 36, 0.4)',
  copper: 'rgba(217, 119, 6, 0.4)',
  none: 'rgba(255,255,255,0.08)',
}

export function Card({ children, style, glow = 'none', onClick, role, 'aria-label': ariaLabel }: CardProps) {
  return (
    <div
      role={role}
      aria-label={ariaLabel}
      onClick={onClick}
      style={{
        background: 'rgba(26, 31, 58, 0.8)',
        border: `1px solid ${BORDER_COLORS[glow]}`,
        borderRadius: '12px',
        padding: '20px',
        boxShadow: glow !== 'none' ? `0 0 20px ${GLOW_COLORS[glow]}` : '0 2px 8px rgba(0,0,0,0.3)',
        cursor: onClick ? 'pointer' : undefined,
        transition: onClick ? 'transform 0.1s ease, box-shadow 0.1s ease' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

type BadgeProps = {
  children: React.ReactNode
  color?: 'violet' | 'emerald' | 'gold' | 'copper' | 'gray' | 'red'
}

const BADGE_STYLES: Record<string, { bg: string; color: string }> = {
  violet: { bg: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa' },
  emerald: { bg: 'rgba(16, 185, 129, 0.2)', color: '#34d399' },
  gold: { bg: 'rgba(251, 191, 36, 0.2)', color: '#fcd34d' },
  copper: { bg: 'rgba(217, 119, 6, 0.2)', color: '#fbbf24' },
  gray: { bg: 'rgba(107, 114, 128, 0.2)', color: '#9ca3af' },
  red: { bg: 'rgba(239, 68, 68, 0.2)', color: '#f87171' },
}

export function Badge({ children, color = 'gray' }: BadgeProps) {
  const s = BADGE_STYLES[color]
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: '12px',
      fontSize: '0.72rem',
      fontWeight: 600,
      background: s.bg,
      color: s.color,
      letterSpacing: '0.03em',
    }}>
      {children}
    </span>
  )
}

type ButtonProps = {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  style?: React.CSSProperties
  'aria-label'?: string
}

const BTN_STYLES = {
  primary: {
    background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    color: '#fff',
    border: '1px solid rgba(139, 92, 246, 0.6)',
  },
  secondary: {
    background: 'rgba(26, 31, 58, 0.9)',
    color: '#d1d5db',
    border: '1px solid rgba(255,255,255,0.15)',
  },
  danger: {
    background: 'rgba(239, 68, 68, 0.15)',
    color: '#f87171',
    border: '1px solid rgba(239, 68, 68, 0.4)',
  },
  ghost: {
    background: 'transparent',
    color: '#a78bfa',
    border: '1px solid rgba(139, 92, 246, 0.3)',
  },
}

export function Button({ children, onClick, variant = 'primary', disabled, type = 'button', style, 'aria-label': ariaLabel }: ButtonProps) {
  const s = BTN_STYLES[variant]
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={{
        padding: '8px 18px',
        borderRadius: '8px',
        fontSize: '0.85rem',
        fontWeight: 600,
        transition: 'opacity 0.15s ease',
        ...s,
        ...style,
      }}
    >
      {children}
    </button>
  )
}
