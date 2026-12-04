import React, { useState } from 'react'
import type { AppState } from '../store/useAppStore'
import { Card, Badge, Button } from '../components/Card'
import { parseCSV, parseText } from '../engine/receiptParser'

function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`
}

type Props = { store: AppState }

export function ReceiptsView({ store }: Props) {
  const { receipts, addReceipts, isLoading } = store
  const [inputText, setInputText] = useState('')
  const [inputMode, setInputMode] = useState<'csv' | 'text'>('csv')
  const [parseError, setParseError] = useState<string | null>(null)
  const [lastAdded, setLastAdded] = useState<number>(0)

  const handleImport = async () => {
    setParseError(null)
    const text = inputText.trim()
    if (!text) return

    let parsed
    if (inputMode === 'csv') {
      parsed = parseCSV(text)
    } else {
      parsed = parseText(text)
    }

    if (parsed.length === 0) {
      setParseError('Could not parse any receipts from the input. Check the format.')
      return
    }

    await addReceipts(parsed)
    setLastAdded(parsed.length)
    setInputText('')
  }

  const unique = receipts.filter(r => !r.isDuplicate)
  const dupes = receipts.filter(r => r.isDuplicate)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#f3f4f6', marginBottom: '4px' }}>
          Receipts
        </h1>
        <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
          Upload purchase receipts as CSV or text. Duplicates are automatically detected.
        </p>
      </div>

      {/* Import panel */}
      <Card glow="violet">
        <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#f3f4f6', marginBottom: '12px' }}>
          Import Receipts
        </h2>

        {/* Mode selector */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          {(['csv', 'text'] as const).map(mode => (
            <button
              key={mode}
              onClick={() => setInputMode(mode)}
              style={{
                padding: '4px 14px',
                borderRadius: '6px',
                fontSize: '0.82rem',
                fontWeight: inputMode === mode ? 600 : 400,
                color: inputMode === mode ? '#fcd34d' : '#9ca3af',
                background: inputMode === mode ? 'rgba(139, 92, 246, 0.2)' : 'transparent',
                border: inputMode === mode ? '1px solid rgba(139,92,246,0.4)' : '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {mode.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Format hint */}
        <div style={{ fontSize: '0.78rem', color: '#6b7280', marginBottom: '8px', fontFamily: 'monospace' }}>
          {inputMode === 'csv'
            ? 'Format: Merchant, YYYY-MM-DD, Product Name, Qty, $Price'
            : 'Free text — one item per line with price, e.g. "GlowForge Foundation $42.00"'}
        </div>

        <textarea
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          aria-label="Receipt input text"
          placeholder={inputMode === 'csv'
            ? 'QuickMart, 2025-11-20, Coffee Beans, 2, $15.99'
            : 'GlowSkin Beauty Supply\n2025-11-25\nLunaGlow Midnight Repair Serum $58.00'}
          style={{
            width: '100%',
            minHeight: '120px',
            background: 'rgba(10, 14, 39, 0.8)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            borderRadius: '8px',
            color: '#f3f4f6',
            padding: '10px',
            fontSize: '0.85rem',
            fontFamily: 'monospace',
            resize: 'vertical',
          }}
        />

        {parseError && (
          <p style={{ color: '#f87171', fontSize: '0.82rem', marginTop: '6px' }}>{parseError}</p>
        )}

        {lastAdded > 0 && (
          <p style={{ color: '#34d399', fontSize: '0.82rem', marginTop: '6px' }}>
            ✓ Added {lastAdded} receipt(s)
          </p>
        )}

        <div style={{ marginTop: '12px' }}>
          <Button onClick={handleImport} disabled={isLoading || !inputText.trim()}>
            Import
          </Button>
        </div>
      </Card>

      {/* Receipt list */}
      <div>
        <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#f3f4f6', marginBottom: '12px' }}>
          {unique.length} unique receipt(s)
          {dupes.length > 0 && (
            <span style={{ marginLeft: '8px' }}>
              <Badge color="copper">{dupes.length} duplicate(s) skipped</Badge>
            </span>
          )}
        </h2>

        {unique.length === 0 && (
          <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>No receipts loaded.</p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {unique.map(receipt => (
            <Card key={receipt.id} style={{ padding: '14px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <div style={{ fontWeight: 600, color: '#f3f4f6' }}>{receipt.merchant}</div>
                  <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{receipt.purchaseDate}</div>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Badge color="gold">{formatCents(receipt.totalCents)}</Badge>
                  <Badge color="gray">{receipt.source}</Badge>
                </div>
              </div>
              <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {receipt.lineItems.map((item, i) => (
                  <div key={i} style={{ fontSize: '0.82rem', color: '#d1d5db', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{item.quantityPurchased > 1 ? `${item.quantityPurchased}× ` : ''}{item.productName}</span>
                    <span style={{ color: '#9ca3af' }}>{formatCents(item.unitPriceCents * item.quantityPurchased)}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
