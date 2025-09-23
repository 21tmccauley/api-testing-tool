/**
 * Main Entry Point - React Application Bootstrap
 * 
 * This file is the entry point for our React application.
 * It's responsible for:
 * - Importing React and ReactDOM
 * - Creating the root React element
 * - Rendering our main App component
 * - Applying global styles
 * 
 * Key React 18+ Concepts:
 * - createRoot: New React 18 API for creating root elements
 * - StrictMode: Development-only wrapper that highlights potential problems
 * - JSX: JavaScript XML syntax for writing React components
 */

import { StrictMode } from 'react'        // React's development mode wrapper
import { createRoot } from 'react-dom/client'  // React 18's new root API
import './index.css'                      // Global CSS styles
import App from './App.jsx'               // Our main App component

// Create React root and render the application
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* StrictMode helps identify potential problems during development */}
    <App />  {/* Our main application component */}
  </StrictMode>,
)
