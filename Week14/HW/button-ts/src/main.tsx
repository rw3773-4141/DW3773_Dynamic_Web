import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// The root exists in index.html; ! is an assertion, not a runtime check.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>,
)
