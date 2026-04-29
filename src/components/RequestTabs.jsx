import { useState } from 'react'
import KeyValueEditor from './KeyValueEditor'

export default function RequestTabs({ request, onChange }) {
  const [tab, setTab] = useState('params')

  const activeCount = (arr) => arr?.filter(r => r.enabled && r.key.trim()).length || 0

  return (
    <div className="req-tabs-wrap">
      <div className="tabs-bar">
        {[
          { id: 'params',  label: 'Params',  count: activeCount(request.params)  },
          { id: 'headers', label: 'Headers', count: activeCount(request.headers) },
          { id: 'body',    label: 'Body',    count: null, show: !['GET','HEAD'].includes(request.method) },
          { id: 'auth',    label: 'Auth',    count: null },
        ].filter(t => t.show !== false).map(t => (
          <button
            key={t.id}
            className={`tab-btn ${tab === t.id ? 'on' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            {t.count > 0 && <span className="tab-badge">{t.count}</span>}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tab === 'params' && (
          <KeyValueEditor
            rows={request.params}
            onChange={params => onChange({ ...request, params })}
            keyPlaceholder="Parameter"
            valuePlaceholder="Value"
          />
        )}

        {tab === 'headers' && (
          <KeyValueEditor
            rows={request.headers}
            onChange={headers => onChange({ ...request, headers })}
            keyPlaceholder="Header name"
            valuePlaceholder="Header value"
          />
        )}

        {tab === 'body' && (
          <div className="body-tab">
            <div className="body-type-bar">
              {['json', 'text', 'form-data', 'xml'].map(bt => (
                <button
                  key={bt}
                  className={`body-type-btn ${request.bodyType === bt ? 'on' : ''}`}
                  onClick={() => onChange({ ...request, bodyType: bt })}
                >
                  {bt}
                </button>
              ))}
            </div>
            <textarea
              className="body-textarea"
              value={request.body}
              onChange={e => onChange({ ...request, body: e.target.value })}
              placeholder={
                request.bodyType === 'json'
                  ? '{\n  "key": "value"\n}'
                  : request.bodyType === 'xml'
                  ? '<root>\n  <key>value</key>\n</root>'
                  : 'Enter request body…'
              }
              spellCheck={false}
            />
            <div className="body-actions">
              {request.bodyType === 'json' && (
                <button
                  className="body-format-btn"
                  onClick={() => {
                    try {
                      const formatted = JSON.stringify(JSON.parse(request.body), null, 2)
                      onChange({ ...request, body: formatted })
                    } catch { /* invalid JSON */ }
                  }}
                >
                  Format JSON
                </button>
              )}
              <button className="body-format-btn" onClick={() => onChange({ ...request, body: '' })}>
                Clear
              </button>
            </div>
          </div>
        )}

        {tab === 'auth' && (
          <div className="auth-tab">
            <div className="auth-type-bar">
              {['none', 'bearer', 'basic', 'api-key'].map(t => (
                <button
                  key={t}
                  className={`body-type-btn ${request.auth?.type === t ? 'on' : ''}`}
                  onClick={() => onChange({ ...request, auth: { ...request.auth, type: t } })}
                >
                  {t === 'none' ? 'No Auth' : t === 'bearer' ? 'Bearer Token' : t === 'basic' ? 'Basic' : 'API Key'}
                </button>
              ))}
            </div>

            {request.auth?.type === 'bearer' && (
              <div className="auth-fields">
                <label className="auth-label">Bearer Token</label>
                <input
                  className="auth-input"
                  type="text"
                  placeholder="Enter token…"
                  value={request.auth.token || ''}
                  onChange={e => onChange({ ...request, auth: { ...request.auth, token: e.target.value } })}
                />
                <p className="auth-hint">Added as: Authorization: Bearer &lt;token&gt;</p>
              </div>
            )}

            {request.auth?.type === 'basic' && (
              <div className="auth-fields">
                <label className="auth-label">Username</label>
                <input
                  className="auth-input"
                  type="text"
                  placeholder="Username"
                  value={request.auth.username || ''}
                  onChange={e => onChange({ ...request, auth: { ...request.auth, username: e.target.value } })}
                />
                <label className="auth-label" style={{ marginTop: 8 }}>Password</label>
                <input
                  className="auth-input"
                  type="password"
                  placeholder="Password"
                  value={request.auth.password || ''}
                  onChange={e => onChange({ ...request, auth: { ...request.auth, password: e.target.value } })}
                />
                <p className="auth-hint">Encoded as Base64 in Authorization header</p>
              </div>
            )}

            {request.auth?.type === 'api-key' && (
              <div className="auth-fields">
                <label className="auth-label">Header Name</label>
                <input
                  className="auth-input"
                  type="text"
                  placeholder="X-API-Key"
                  value={request.auth.headerName || ''}
                  onChange={e => onChange({ ...request, auth: { ...request.auth, headerName: e.target.value } })}
                />
                <label className="auth-label" style={{ marginTop: 8 }}>API Key Value</label>
                <input
                  className="auth-input"
                  type="text"
                  placeholder="your-api-key"
                  value={request.auth.apiKey || ''}
                  onChange={e => onChange({ ...request, auth: { ...request.auth, apiKey: e.target.value } })}
                />
              </div>
            )}

            {request.auth?.type === 'none' && (
              <div className="auth-none">No authentication will be added to this request.</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
