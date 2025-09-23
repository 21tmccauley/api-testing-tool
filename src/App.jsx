// React imports - using ES6 modules (Vite handles this automatically)
import { useState } from 'react'  // useState is a React Hook for managing component state
import './App.css'  // Import CSS file for component styling

/**
 * Main App Component - Functional Component using React Hooks
 * This is the root component that contains all the API testing functionality
 * 
 * Key React Concepts Demonstrated:
 * - Functional Components (modern React approach)
 * - useState Hook for state management
 * - Event handling with onClick, onChange
 * - Conditional rendering with && operator
 * - Array methods (map, slice) for data manipulation
 */
function App() {
  // useState Hook - manages component state
  // Each useState returns [currentValue, setterFunction]
  // State updates trigger re-renders automatically
  
  const [url, setUrl] = useState('')           // API endpoint URL
  const [method, setMethod] = useState('GET')  // HTTP method (GET, POST, etc.)
  const [headers, setHeaders] = useState('')   // Custom headers as string
  const [body, setBody] = useState('')         // Request body for POST/PUT
  const [response, setResponse] = useState(null) // API response data
  const [loading, setLoading] = useState(false)  // Loading state for UI feedback
  const [history, setHistory] = useState([])     // Array of previous requests

  /**
   * makeApiCall - Async function to handle API requests
   * Demonstrates:
   * - Async/await pattern for handling promises
   * - Error handling with try/catch/finally
   * - Fetch API for HTTP requests
   * - State updates with functional updates
   * - Array manipulation (spread operator, slice)
   */
  const makeApiCall = async () => {
    // Input validation - early return pattern
    if (!url.trim()) {
      alert('Please enter a URL')
      return
    }

    // Set loading state to show UI feedback
    setLoading(true)
    const startTime = Date.now() // Performance measurement

    try {
      // Build request options object
      let requestOptions = {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          ...parseHeaders(headers) // Spread operator to merge headers
        }
      }

      // Only add body for methods that support it
      if (method !== 'GET' && body.trim()) {
        requestOptions.body = body
      }

      // Fetch API - modern way to make HTTP requests
      const apiResponse = await fetch(url, requestOptions)
      const endTime = Date.now()
      const responseTime = endTime - startTime

      // Handle different response types
      let responseData
      const contentType = apiResponse.headers.get('content-type')
      
      // Check if response is JSON or text
      if (contentType && contentType.includes('application/json')) {
        responseData = await apiResponse.json() // Parse JSON response
      } else {
        responseData = await apiResponse.text() // Get text response
      }

      // Create response object with all relevant data
      const responseInfo = {
        url,
        method,
        status: apiResponse.status,
        statusText: apiResponse.statusText,
        responseTime,
        timestamp: new Date().toISOString(),
        headers: Object.fromEntries(apiResponse.headers.entries()), // Convert Headers to object
        data: responseData
      }

      // Update state with response data
      setResponse(responseInfo)
      // Functional state update - keeps last 10 requests
      setHistory(prev => [responseInfo, ...prev.slice(0, 9)])
    } catch (error) {
      // Handle network errors or other failures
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
      // Always run this code, regardless of success/failure
      setLoading(false)
    }
  }

  /**
   * parseHeaders - Utility function to parse header string into object
   * Demonstrates:
   * - String manipulation methods (split, trim, join)
   * - Array destructuring with rest operator
   * - Object property assignment
   * - Early return pattern
   */
  const parseHeaders = (headerString) => {
    if (!headerString.trim()) return {} // Early return for empty string
    
    const headers = {}
    headerString.split('\n').forEach(line => {
      // Array destructuring: key gets first element, valueParts gets the rest
      const [key, ...valueParts] = line.split(':')
      if (key && valueParts.length > 0) {
        // Handle headers with colons in values (like URLs)
        headers[key.trim()] = valueParts.join(':').trim()
      }
    })
    return headers
  }

  /**
   * loadFromHistory - Loads a previous request back into the form
   * Demonstrates:
   * - Function that takes parameters
   * - Multiple state updates
   */
  const loadFromHistory = (historyItem) => {
    setUrl(historyItem.url)
    setMethod(historyItem.method)
  }

  /**
   * clearResponse - Resets the response state
   * Simple utility function for UI interaction
   */
  const clearResponse = () => {
    setResponse(null)
  }

  /**
   * clearHistory - Resets the history array
   * Demonstrates setting array state to empty array
   */
  const clearHistory = () => {
    setHistory([])
  }

  // JSX Return - This is what gets rendered to the DOM
  // JSX allows us to write HTML-like syntax in JavaScript
  return (
    <div className="app">
      {/* JSX Comments use curly braces and /* */}
      <header className="app-header">
        <h1>API Testing Tool</h1>
        <p>Test APIs, measure response times, and view responses</p>
      </header>

      <div className="main-container">
        <div className="request-panel">
          <div className="request-form">
            {/* Form Group - Demonstrates controlled components */}
            <div className="form-group">
              <label>Method</label>
              {/* Controlled Select Element - value and onChange create two-way data binding */}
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

            {/* URL Input - Controlled component with placeholder */}
            <div className="form-group">
              <label>URL</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)} // Event handler with arrow function
                placeholder="https://api.example.com/endpoint"
              />
            </div>

            {/* Headers Textarea - Multi-line input for custom headers */}
            <div className="form-group">
              <label>Headers (one per line, format: Key: Value)</label>
              <textarea
                value={headers}
                onChange={(e) => setHeaders(e.target.value)}
                placeholder="Authorization: Bearer token&#10;Content-Type: application/json"
                rows="3"
              />
            </div>

            {/* Conditional Rendering - Only show body input for methods that support it */}
            {/* This demonstrates React's conditional rendering with && operator */}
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

            {/* Button Group - Demonstrates event handlers and conditional content */}
            <div className="button-group">
              {/* Primary Action Button - onClick handler and disabled state */}
              <button 
                onClick={makeApiCall}  // Event handler function reference
                disabled={loading}    // Disabled state based on loading
                className="send-button"
              >
                {/* Ternary operator for conditional content */}
                {loading ? 'Sending...' : 'Send Request'}
              </button>
              {/* Secondary Action Button */}
              <button onClick={clearResponse} className="clear-button">
                Clear Response
              </button>
            </div>
          </div>
        </div>

        <div className="response-panel">
          {/* Conditional Rendering - Only show response section if response exists */}
          {/* This uses the && operator for conditional rendering */}
          {response && (
            <div className="response-container">
              <div className="response-header">
                <h3>Response</h3>
                <div className="response-meta">
                  {/* Dynamic className with template literals and conditional logic */}
                  <span className={`status-badge status-${response.status >= 200 && response.status < 300 ? 'success' : 'error'}`}>
                    {/* Fallback value with || operator */}
                    {response.status || 'Error'}
                  </span>
                  <span className="response-time">
                    {response.responseTime}ms
                  </span>
                  <span className="timestamp">
                    {/* Date formatting - converting ISO string to locale time */}
                    {new Date(response.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>

              <div className="response-content">
                <div className="response-section">
                  <h4>Headers</h4>
                  <pre className="response-text">
                    {/* JSON.stringify with pretty printing (null, 2) */}
                    {JSON.stringify(response.headers || {}, null, 2)}
                  </pre>
                </div>

                <div className="response-section">
                  <h4>Body</h4>
                  <pre className="response-text">
                    {/* Type checking and conditional formatting */}
                    {typeof response.data === 'object' 
                      ? JSON.stringify(response.data, null, 2)  // Pretty print objects
                      : response.data || response.error        // Show text or error
                    }
                  </pre>
                </div>
              </div>
      </div>
          )}

          {/* History Panel - Shows previous requests */}
          {history.length > 0 && (
            <div className="history-panel">
              <div className="history-header">
                <h3>Request History</h3>
                <button onClick={clearHistory} className="clear-history-button">
                  Clear History
                </button>
              </div>
              <div className="history-list">
                {/* Array.map() - React's way of rendering lists */}
                {/* Each item needs a unique 'key' prop for React's reconciliation */}
                {history.map((item, index) => (
                  <div 
                    key={index}  // Key prop for React's virtual DOM
                    className="history-item"
                    onClick={() => loadFromHistory(item)}  // Arrow function with parameter
                  >
                    <div className="history-method">{item.method}</div>
                    <div className="history-url">{item.url}</div>
                    <div className="history-meta">
                      {/* Dynamic className based on status */}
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

// Default export - this is what gets imported when other files import from this module
// ES6 module system (handled by Vite)
export default App