export default function KeyValueEditor({ rows = [], onChange, keyPlaceholder = 'Key', valuePlaceholder = 'Value' }) {
  function update(idx, field, val) {
    const next = rows.map((r, i) => i === idx ? { ...r, [field]: val } : r)
    onChange(next)
  }

  function add() {
    onChange([...rows, { key: '', value: '', enabled: true }])
  }

  function remove(idx) {
    onChange(rows.filter((_, i) => i !== idx))
  }

  return (
    <div className="kv-editor">
      {rows.map((row, i) => (
        <div key={i} className="kv-row">
          <input
            type="checkbox"
            className="kv-check"
            checked={row.enabled}
            onChange={e => update(i, 'enabled', e.target.checked)}
            title="Enable/disable"
          />
          <input
            className="kv-input kv-key"
            placeholder={keyPlaceholder}
            value={row.key}
            onChange={e => update(i, 'key', e.target.value)}
            spellCheck={false}
          />
          <span className="kv-sep">:</span>
          <input
            className="kv-input kv-val"
            placeholder={valuePlaceholder}
            value={row.value}
            onChange={e => update(i, 'value', e.target.value)}
            spellCheck={false}
          />
          <button className="kv-del" onClick={() => remove(i)} title="Remove">✕</button>
        </div>
      ))}
      <button className="kv-add" onClick={add}>+ Add</button>
    </div>
  )
}
