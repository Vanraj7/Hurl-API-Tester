import { useState } from 'react'
import { syntaxHighlight, formatSize, formatDuration } from '../utils/formatter'
import { getStatusColor, getStatusLabel } from '../utils/constants'

export default function ResponsePanel({ response, loading, error }) {
  const [tab, setTab] = useState('body')
  const [wrap, setWrap] = useState(true)
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(response?.body || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="response-panel" style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18, flex:1 }}>
        <div className="pulse-bars">
          {[0,1,2,3,4,5].map(i => (
            <div key={i} className="pulse-bar" style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
        <div className="loading-label">Sending request…</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="response-panel" style={{ padding:24, display:'flex', flexDirection:'column', gap:14, overflowY:'auto' }}>
        <div className="error-header">
          <span className="error-icon">⚠</span>
          <span className="error-title">Request Failed</span>
          {error.duration && <span className="error-duration">{formatDuration(error.duration)}</span>}
        </div>
        <p className="error-body">{error.message}</p>
        <div className="error-tips">
          <div className="tip-title">Common fixes:</div>
          <ul className="tip-list">
            <li>Check the URL is correct and the server is running</li>
            <li>CORS may block browser requests — use a public API or a CORS proxy</li>
            <li>Ensure the API doesn't require authentication</li>
          </ul>
        </div>
      </div>
    )
  }

  if (!response) {
    return (
      <div className="response-panel" style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12, flex:1, color:'var(--text3)' }}>
        <svg width="52" height="52" viewBox="0 0 48 48" fill="none">
          <rect x="4" y="8" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3"/>
          <path d="M4 16h40" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3"/>
          <circle cx="12" cy="12" r="2" fill="currentColor" fillOpacity="0.3"/>
          <circle cx="18" cy="12" r="2" fill="currentColor" fillOpacity="0.3"/>
          <circle cx="24" cy="12" r="2" fill="currentColor" fillOpacity="0.3"/>
          <path d="M12 26h10M12 32h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.25"/>
        </svg>
        <div style={{ fontSize:15, color:'var(--text2)' }}>Send a request to see the response</div>
        <div style={{ fontSize:13, color:'var(--text3)', fontFamily:'var(--mono)' }}>Hit Send or press Enter in the URL bar</div>
      </div>
    )
  }

  const statusColor = getStatusColor(response.status)

  // Safely parse + highlight JSON — fall back to raw text if invalid
  let formattedBody = response.body || ''
  let isValidJson = false
  if (response.isJson && response.body) {
    try {
      const parsed = JSON.parse(response.body)
      formattedBody = syntaxHighlight(JSON.stringify(parsed, null, 2))
      isValidJson = true
    } catch {
      formattedBody = response.body || ''
    }
  }

  const isEmpty = !response.body || response.body.trim() === ''

  return (
    <div className="response-panel" style={{ display:'flex', flexDirection:'column', flex:1, minHeight:0, overflow:'hidden' }}>

      {/* Status bar */}
      <div className="res-status-bar">
        <div className="res-status-left">
          <span className="res-status-code" style={{ color: statusColor }}>{response.status}</span>
          <span className="res-status-text" style={{ color: statusColor }}>{getStatusLabel(response.status)}</span>
        </div>
        <div className="res-meta">
          <span className="res-meta-item">⏱ {formatDuration(response.duration)}</span>
          <span className="res-meta-sep">·</span>
          <span className="res-meta-item">⬇ {formatSize(response.size)}</span>
        </div>
      </div>

      {/* Response tabs */}
      <div className="res-tabs-bar">
        {['body', 'headers'].map(t => (
          <button
            key={t}
            className={`tab-btn ${tab === t ? 'on' : ''}`}
            onClick={() => setTab(t)}
          >
            {t === 'body' ? 'Body' : `Headers (${Object.keys(response.headers).length})`}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        {tab === 'body' && (
          <div className="res-actions">
            <button className={`res-action-btn ${wrap ? 'on' : ''}`} onClick={() => setWrap(w => !w)}>Wrap</button>
            <button className="res-action-btn" onClick={copy}>{copied ? '✓ Copied' : 'Copy'}</button>
          </div>
        )}
      </div>

      {/* Body */}
      {tab === 'body' && (
        <div
          style={{
            flex: 1,
            overflow: 'auto',
            minHeight: 0,
            background: 'var(--bg)',
          }}
        >
          {isEmpty ? (
            <div style={{ padding:24, color:'var(--text3)', fontFamily:'var(--mono)', fontSize:13 }}>
              — Empty response body —
            </div>
          ) : isValidJson ? (
            <pre
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 13,
                lineHeight: 1.8,
                padding: 16,
                whiteSpace: wrap ? 'pre-wrap' : 'pre',
                wordBreak: wrap ? 'break-all' : 'normal',
                color: 'var(--text)',
                tabSize: 2,
                margin: 0,
              }}
              dangerouslySetInnerHTML={{ __html: formattedBody }}
            />
          ) : (
            <pre
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 13,
                lineHeight: 1.8,
                padding: 16,
                whiteSpace: wrap ? 'pre-wrap' : 'pre',
                wordBreak: wrap ? 'break-all' : 'normal',
                color: 'var(--text2)',
                tabSize: 2,
                margin: 0,
              }}
            >
              {response.body}
            </pre>
          )}
        </div>
      )}

      {/* Headers */}
      {tab === 'headers' && (
        <div style={{ flex:1, overflowY:'auto', padding:'10px 14px', display:'flex', flexDirection:'column', gap:3 }}>
          {Object.entries(response.headers).map(([k, v]) => (
            <div key={k} className="res-header-row">
              <span className="res-header-key">{k}</span>
              <span className="res-header-val">{v}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}