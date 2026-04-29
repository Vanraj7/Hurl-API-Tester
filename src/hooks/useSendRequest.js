import { useState, useCallback } from 'react'
import { buildUrl, formatSize } from '../utils/formatter'

export function useSendRequest() {
  const [response, setResponse] = useState(null)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)

  const send = useCallback(async (request) => {
    setLoading(true)
    setError(null)
    setResponse(null)

    const { method, url, headers = [], params = [], body, bodyType, auth } = request

    if (!url.trim()) {
      setError('Please enter a URL')
      setLoading(false)
      return
    }

    const finalUrl = buildUrl(url.trim(), params)

    // Build headers
    const headerObj = {}
    headers.filter(h => h.enabled && h.key.trim()).forEach(h => {
      headerObj[h.key] = h.value
    })

    // Auth
    if (auth?.type === 'bearer' && auth.token) {
      headerObj['Authorization'] = `Bearer ${auth.token}`
    } else if (auth?.type === 'basic' && auth.username) {
      headerObj['Authorization'] = 'Basic ' + btoa(`${auth.username}:${auth.password}`)
    }

    // Body
    let fetchBody = undefined
    if (!['GET', 'HEAD'].includes(method) && body?.trim()) {
      fetchBody = body
      if (bodyType === 'json' && !headerObj['Content-Type']) {
        headerObj['Content-Type'] = 'application/json'
      }
    }

    const start = performance.now()

    try {
      const res = await fetch(finalUrl, {
        method,
        headers: headerObj,
        body: fetchBody,
        // Note: mode:'cors' is default; some APIs may block browser requests
      })

      const duration = performance.now() - start
      const resHeaders = {}
      res.headers.forEach((v, k) => { resHeaders[k] = v })

      const contentType = res.headers.get('content-type') || ''
      let responseBody = ''
      let isJson = false

      try {
        if (contentType.includes('application/json') || contentType.includes('text/')) {
          responseBody = await res.text()
          isJson = contentType.includes('application/json')
        } else if (contentType === '') {
          // No content-type — try reading as text anyway
          responseBody = await res.text()
          // Sniff if it looks like JSON
          const trimmed = responseBody.trim()
          isJson = trimmed.startsWith('{') || trimmed.startsWith('[')
        } else {
          responseBody = `[Binary data — ${contentType || 'unknown'}]`
        }
      } catch {
        responseBody = '[Could not read response body]'
      }

      const sizeBytes = new Blob([responseBody]).size

      setResponse({
        status:   res.status,
        statusText: res.statusText,
        headers:  resHeaders,
        body:     responseBody,
        isJson,
        duration,
        size:     sizeBytes,
        url:      finalUrl,
        method,
      })
    } catch (e) {
      const duration = performance.now() - start
      let message = e.message
      if (message === 'Failed to fetch') {
        message = 'Request failed — the server may be unreachable, or CORS is blocking the request. Try a public API or a CORS proxy.'
      }
      setError({ message, duration })
    } finally {
      setLoading(false)
    }
  }, [])

  return { send, response, loading, error }
}