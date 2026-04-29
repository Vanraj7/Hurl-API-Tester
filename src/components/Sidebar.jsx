import { useState } from 'react'
import { METHOD_COLORS } from '../utils/constants'

export default function Sidebar({
  collections, history,
  activeReqId,
  onSelectRequest, onAddCollection, onAddRequest,
  onDeleteCollection, onDeleteRequest, onDuplicateRequest,
  onRenameCollection, onClearHistory,
}) {
  const [tab, setTab]             = useState('collections') // 'collections' | 'history'
  const [openCols, setOpenCols]   = useState(() => new Set(collections.map(c => c.id)))
  const [renamingCol, setRenamingCol] = useState(null)
  const [renameVal, setRenameVal] = useState('')
  const [ctxMenu, setCtxMenu]     = useState(null) // { type, id, colId, x, y }

  function toggleCol(id) {
    setOpenCols(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  function startRename(col) {
    setRenamingCol(col.id)
    setRenameVal(col.name)
  }

  function commitRename(colId) {
    if (renameVal.trim()) onRenameCollection(colId, renameVal.trim())
    setRenamingCol(null)
  }

  function openCtx(e, type, ids) {
    e.preventDefault()
    setCtxMenu({ type, ...ids, x: e.clientX, y: e.clientY })
  }

  function closeCtx() { setCtxMenu(null) }

  const mc = (m) => METHOD_COLORS[m] || METHOD_COLORS.GET

  return (
    <aside className="sidebar" onClick={closeCtx}>
      {/* Tab bar */}
      <div className="sidebar-tabs">
        <button className={`stab ${tab === 'collections' ? 'on' : ''}`} onClick={() => setTab('collections')}>Collections</button>
        <button className={`stab ${tab === 'history' ? 'on' : ''}`} onClick={() => setTab('history')}>History</button>
      </div>

      {tab === 'collections' && (
        <div className="sidebar-body">
          <div className="sidebar-toolbar">
            <button className="sidebar-action-btn" onClick={() => onAddCollection()}>+ New Collection</button>
          </div>

          {collections.length === 0 && (
            <div className="sidebar-empty">No collections yet. Create one above.</div>
          )}

          {collections.map(col => (
            <div key={col.id} className="collection-group">
              {/* Collection header */}
              <div
                className="col-header"
                onClick={() => toggleCol(col.id)}
                onContextMenu={e => openCtx(e, 'collection', { colId: col.id })}
              >
                <span className="col-arrow">{openCols.has(col.id) ? '▾' : '▸'}</span>
                {renamingCol === col.id ? (
                  <input
                    className="col-rename-input"
                    value={renameVal}
                    autoFocus
                    onChange={e => setRenameVal(e.target.value)}
                    onBlur={() => commitRename(col.id)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') commitRename(col.id)
                      if (e.key === 'Escape') setRenamingCol(null)
                    }}
                    onClick={e => e.stopPropagation()}
                  />
                ) : (
                  <span className="col-name" onDoubleClick={() => startRename(col)}>{col.name}</span>
                )}
                <span className="col-count">{col.requests.length}</span>
                <button
                  className="col-add-btn"
                  onClick={e => { e.stopPropagation(); onAddRequest(col.id) }}
                  title="Add request"
                >+</button>
              </div>

              {/* Requests */}
              {openCols.has(col.id) && (
                <div className="col-requests">
                  {col.requests.length === 0 && (
                    <div className="req-empty">No requests. Click + to add.</div>
                  )}
                  {col.requests.map(req => (
                    <div
                      key={req.id}
                      className={`req-item ${activeReqId === req.id ? 'active' : ''}`}
                      onClick={() => onSelectRequest(col.id, req)}
                      onContextMenu={e => openCtx(e, 'request', { colId: col.id, reqId: req.id })}
                    >
                      <span
                        className="req-method-badge"
                        style={{ color: mc(req.method).text, background: mc(req.method).bg }}
                      >
                        {req.method}
                      </span>
                      <span className="req-name">{req.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'history' && (
        <div className="sidebar-body">
          {history.length > 0 && (
            <div className="sidebar-toolbar">
              <button className="sidebar-action-btn danger" onClick={onClearHistory}>Clear All</button>
            </div>
          )}
          {history.length === 0 && (
            <div className="sidebar-empty">No history yet. Send a request to see it here.</div>
          )}
          {history.map(h => (
            <div
              key={h.id}
              className="history-item"
              onClick={() => onSelectRequest(null, h.request)}
            >
              <div className="history-top">
                <span
                  className="req-method-badge"
                  style={{ color: mc(h.request?.method || 'GET').text, background: mc(h.request?.method || 'GET').bg }}
                >
                  {h.request?.method || 'GET'}
                </span>
                <span
                  className="history-status"
                  style={{ color: h.status >= 400 ? '#f87171' : h.status >= 300 ? '#fbbf24' : '#00ff88' }}
                >
                  {h.status}
                </span>
              </div>
              <div className="history-url">{h.request?.url || '—'}</div>
              <div className="history-time">{new Date(h.id).toLocaleTimeString()}</div>
            </div>
          ))}
        </div>
      )}

      {/* Context menu */}
      {ctxMenu && (
        <div
          className="ctx-menu"
          style={{ position: 'fixed', top: ctxMenu.y, left: ctxMenu.x }}
          onClick={e => e.stopPropagation()}
        >
          {ctxMenu.type === 'collection' && (
            <>
              <button className="ctx-item" onClick={() => { onAddRequest(ctxMenu.colId); closeCtx() }}>+ Add Request</button>
              <button className="ctx-item" onClick={() => { startRename(collections.find(c => c.id === ctxMenu.colId)); closeCtx() }}>Rename</button>
              <div className="ctx-sep" />
              <button className="ctx-item danger" onClick={() => { onDeleteCollection(ctxMenu.colId); closeCtx() }}>Delete Collection</button>
            </>
          )}
          {ctxMenu.type === 'request' && (
            <>
              <button className="ctx-item" onClick={() => {
                const req = collections.find(c => c.id === ctxMenu.colId)?.requests.find(r => r.id === ctxMenu.reqId)
                if (req) onDuplicateRequest(ctxMenu.colId, req)
                closeCtx()
              }}>Duplicate</button>
              <div className="ctx-sep" />
              <button className="ctx-item danger" onClick={() => { onDeleteRequest(ctxMenu.colId, ctxMenu.reqId); closeCtx() }}>Delete</button>
            </>
          )}
        </div>
      )}
    </aside>
  )
}
