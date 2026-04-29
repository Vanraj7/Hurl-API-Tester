import { useState } from 'react'
import { DEFAULT_COLLECTIONS, newRequest } from '../utils/constants'

const KEY = 'hurl_collections'

function load() {
  try {
    const s = localStorage.getItem(KEY)
    return s ? JSON.parse(s) : DEFAULT_COLLECTIONS
  } catch { return DEFAULT_COLLECTIONS }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function useCollections() {
  const [collections, setCollections] = useState(load)

  function update(fn) {
    setCollections(prev => {
      const next = fn(prev)
      save(next)
      return next
    })
  }

  function addCollection(name = 'New Collection') {
    const col = { id: Date.now().toString(), name, requests: [] }
    update(prev => [...prev, col])
    return col
  }

  function renameCollection(colId, name) {
    update(prev => prev.map(c => c.id === colId ? { ...c, name } : c))
  }

  function deleteCollection(colId) {
    update(prev => prev.filter(c => c.id !== colId))
  }

  function addRequest(colId) {
    const req = newRequest()
    update(prev => prev.map(c =>
      c.id === colId ? { ...c, requests: [...c.requests, req] } : c
    ))
    return req
  }

  function saveRequest(colId, req) {
    update(prev => prev.map(c =>
      c.id === colId
        ? { ...c, requests: c.requests.map(r => r.id === req.id ? req : r) }
        : c
    ))
  }

  function deleteRequest(colId, reqId) {
    update(prev => prev.map(c =>
      c.id === colId
        ? { ...c, requests: c.requests.filter(r => r.id !== reqId) }
        : c
    ))
  }

  function duplicateRequest(colId, req) {
    const dup = { ...req, id: Date.now().toString(), name: req.name + ' (copy)' }
    update(prev => prev.map(c =>
      c.id === colId ? { ...c, requests: [...c.requests, dup] } : c
    ))
    return dup
  }

  return {
    collections,
    addCollection,
    renameCollection,
    deleteCollection,
    addRequest,
    saveRequest,
    deleteRequest,
    duplicateRequest,
  }
}
