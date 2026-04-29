import { useState } from 'react'
import { useCollections } from './hooks/useCollections'
import { useHistory }     from './hooks/useHistory'
import { useSendRequest } from './hooks/useSendRequest'
import { newRequest }     from './utils/constants'

import Sidebar       from './components/Sidebar'
import RequestBar    from './components/RequestBar'
import RequestTabs   from './components/RequestTabs'
import ResponsePanel from './components/ResponsePanel'

export default function App() {
  const cols = useCollections()
  const hist = useHistory()
  const { send, response, loading, error } = useSendRequest()

  const [activeColId, setActiveColId] = useState(null)
  const [request, setRequest]         = useState(newRequest({
    name: 'Untitled Request',
    url: 'https://jsonplaceholder.typicode.com/posts/1',
    method: 'GET',
  }))

  function selectRequest(colId, req) {
    setActiveColId(colId)
    setRequest({ ...req })
  }

  async function handleSend() {
    await send(request)
    hist.push({ request, status: null }) // status updated below via response
  }

  function handleSave() {
    if (!activeColId) {
      // Save to first collection or create one
      const colId = cols.collections[0]?.id
      if (!colId) {
        const col = cols.addCollection('My Collection')
        cols.saveRequest(col.id, request)
        setActiveColId(col.id)
      } else {
        const existing = cols.collections.find(c =>
          c.requests.some(r => r.id === request.id)
        )
        if (existing) {
          cols.saveRequest(existing.id, request)
        } else {
          cols.saveRequest(colId, { ...request, id: Date.now().toString() })
        }
      }
    } else {
      const existing = cols.collections
        .find(c => c.id === activeColId)
        ?.requests.some(r => r.id === request.id)
      if (existing) {
        cols.saveRequest(activeColId, request)
      } else {
        cols.saveRequest(activeColId, { ...request, id: Date.now().toString() })
      }
    }
  }

  function handleAddRequest(colId) {
    const req = cols.addRequest(colId)
    selectRequest(colId, req)
  }

  return (
    <div className="app-layout">
      {/* Header */}
      <header className="app-header">
        <div className="app-brand">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M2 11h4l2.5-7L12 18l2.5-9L17 11h3" stroke="#00ff88" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="app-brand-name">Hurl</span>
          <span className="app-brand-sub">API Tester</span>
        </div>
        <div className="app-header-right">
          <button
            className="save-btn"
            onClick={handleSave}
            title="Save request to collection"
          >
            Save
          </button>
          <button
            className="new-req-btn"
            onClick={() => { setActiveColId(null); setRequest(newRequest()) }}
          >
            + New
          </button>
        </div>
      </header>

      <div className="app-body">
        {/* Sidebar */}
        <Sidebar
          collections={cols.collections}
          history={hist.history}
          activeReqId={request.id}
          onSelectRequest={selectRequest}
          onAddCollection={cols.addCollection}
          onAddRequest={handleAddRequest}
          onDeleteCollection={cols.deleteCollection}
          onDeleteRequest={cols.deleteRequest}
          onDuplicateRequest={cols.duplicateRequest}
          onRenameCollection={cols.renameCollection}
          onClearHistory={hist.clear}
        />

        {/* Main workspace */}
        <main className="workspace">
          {/* Request bar */}
          <RequestBar
            request={request}
            onChange={setRequest}
            onSend={handleSend}
            loading={loading}
          />

          {/* Split: request config top, response bottom */}
          <div className="workspace-split">
            <div className="workspace-top">
              <RequestTabs request={request} onChange={setRequest} />
            </div>
            <div className="workspace-divider" />
            <div className="workspace-bottom">
              <ResponsePanel response={response} loading={loading} error={error} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
