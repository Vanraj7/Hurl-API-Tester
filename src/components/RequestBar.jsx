import { HTTP_METHODS, METHOD_COLORS } from '../utils/constants'

export default function RequestBar({ request, onChange, onSend, loading }) {
  const mc = METHOD_COLORS[request.method] || METHOD_COLORS.GET

  return (
    <div className="request-bar">
      {/* Method selector */}
      <select
        className="method-select"
        value={request.method}
        onChange={e => onChange({ ...request, method: e.target.value })}
        style={{ color: mc.text, borderColor: mc.border }}
      >
        {HTTP_METHODS.map(m => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>

      {/* URL input */}
      <input
        className="url-input"
        type="text"
        placeholder="https://api.example.com/endpoint"
        value={request.url}
        onChange={e => onChange({ ...request, url: e.target.value })}
        onKeyDown={e => e.key === 'Enter' && !loading && onSend()}
        spellCheck={false}
        autoCapitalize="none"
        autoCorrect="off"
      />

      {/* Name input */}
      <input
        className="req-name-input"
        type="text"
        placeholder="Request name"
        value={request.name}
        onChange={e => onChange({ ...request, name: e.target.value })}
      />

      {/* Send */}
      <button
        className="send-btn"
        onClick={onSend}
        disabled={loading || !request.url.trim()}
      >
        {loading ? (
          <span className="send-spinner" />
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 6-12 6V8.5L9 7 1 5.5V1z" fill="currentColor"/>
            </svg>
            Send
          </>
        )}
      </button>
    </div>
  )
}
