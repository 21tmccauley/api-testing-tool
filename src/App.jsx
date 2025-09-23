import { useState } from 'react'
import './App.css'

function App() {
  const [url, setUrl] = useState('')
  const [method, setMethod] = useState('GET')
  const [headers, setHeaders] = useState('')
  const [body, setBody] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])

  const makeApiCall = async () => {
    if (!url.trim()) {
      alert('Please enter a URL')
      return
    }

    setLoading(true)
    const startTime = Date.now()

    try {
      let requestOptions = {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          ...parseHeaders(headers)
        }
      }

      if (method !== 'GET' && body.trim()) {
        requestOptions.body = body
      }

      const apiResponse = await fetch(url, requestOptions)
      const endTime = Date.now()
      const responseTime = endTime - startTime

      let responseData
      const contentType = apiResponse.headers.get('content-type')
      
      if (contentType && contentType.includes('application/json')) {
        responseData = await apiResponse.json()
      } else {
        responseData = await apiResponse.text()
      }

      const responseInfo = {
        url,
        method,
        status: apiResponse.status,
        statusText: apiResponse.statusText,
        responseTime,
        timestamp: new Date().toISOString(),
        headers: Object.fromEntries(apiResponse.headers.entries()),
        data: responseData
      }

      setResponse(responseInfo)
      setHistory(prev => [responseInfo, ...prev.slice(0, 9)]) // Keep last 10 requests
    } catch (error) {
      const endTime = Date.now()
      const responseTime = endTime - startTime
      
      const errorResponse = {
        url,
        method,
        error: error.message,
        responseTime,
        timestamp: new Date().toISOString(),
        data: null
      }

      setResponse(errorResponse)
      setHistory(prev => [errorResponse, ...prev.slice(0, 9)])
    } finally {
      setLoading(false)
    }
  }

  const parseHeaders = (headerString) => {
    if (!headerString.trim()) return {}
    
    const headers = {}
    headerString.split('\n').forEach(line => {
      const [key, ...valueParts] = line.split(':')
      if (key && valueParts.length > 0) {
        headers[key.trim()] = valueParts.join(':').trim()
      }
    })
    return headers
  }

  const loadFromHistory = (historyItem) => {
    setUrl(historyItem.url)
    setMethod(historyItem.method)
  }

  const clearResponse = () => {
    setResponse(null)
  }

  const clearHistory = () => {
    setHistory([])
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>API Testing Tool</h1>
        <p>Test APIs, measure response times, and view responses</p>
      </header>

      <div className="main-container">
        <div className="request-panel">
          <div className="request-form">
            <div className="form-group">
              <label>Method</label>
              <select value={method} onChange={(e) => setMethod(e.target.value)}>
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
                <option value="PATCH">PATCH</option>
                <option value="HEAD">HEAD</option>
                <option value="OPTIONS">OPTIONS</option>
              </select>
            </div>

            <div className="form-group">
              <label>URL</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://api.example.com/endpoint"
              />
            </div>

            <div className="form-group">
              <label>Headers (one per line, format: Key: Value)</label>
              <textarea
                value={headers}
                onChange={(e) => setHeaders(e.target.value)}
                placeholder="Authorization: Bearer token&#10;Content-Type: application/json"
                rows="3"
              />
            </div>

            {method !== 'GET' && (
              <div className="form-group">
                <label>Request Body</label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder='{"key": "value"}'
                  rows="5"
                />
              </div>
            )}

            <div className="button-group">
              <button 
                onClick={makeApiCall} 
                disabled={loading}
                className="send-button"
              >
                {loading ? 'Sending...' : 'Send Request'}
              </button>
              <button onClick={clearResponse} className="clear-button">
                Clear Response
              </button>
            </div>
          </div>
        </div>

        <div className="response-panel">
          {response && (
            <div className="response-container">
              <div className="response-header">
                <h3>Response</h3>
                <div className="response-meta">
                  <span className={`status-badge status-${response.status >= 200 && response.status < 300 ? 'success' : 'error'}`}>
                    {response.status || 'Error'}
                  </span>
                  <span className="response-time">
                    {response.responseTime}ms
                  </span>
                  <span className="timestamp">
                    {new Date(response.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>

              <div className="response-content">
                <div className="response-section">
                  <h4>Headers</h4>
                  <pre className="response-text">
                    {JSON.stringify(response.headers || {}, null, 2)}
                  </pre>
                </div>

                <div className="response-section">
                  <h4>Body</h4>
                  <pre className="response-text">
                    {typeof response.data === 'object' 
                      ? JSON.stringify(response.data, null, 2)
                      : response.data || response.error
                    }
                  </pre>
                </div>
              </div>
            </div>
          )}

          {history.length > 0 && (
            <div className="history-panel">
              <div className="history-header">
                <h3>Request History</h3>
                <button onClick={clearHistory} className="clear-history-button">
                  Clear History
                </button>
              </div>
              <div className="history-list">
                {history.map((item, index) => (
                  <div 
                    key={index} 
                    className="history-item"
                    onClick={() => loadFromHistory(item)}
                  >
                    <div className="history-method">{item.method}</div>
                    <div className="history-url">{item.url}</div>
                    <div className="history-meta">
                      <span className={`history-status status-${item.status >= 200 && item.status < 300 ? 'success' : 'error'}`}>
                        {item.status || 'Error'}
                      </span>
                      <span className="history-time">{item.responseTime}ms</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App