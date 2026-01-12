import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css' // <- required so Tailwind CSS is included

createRoot(document.getElementById('root')).render(
  <App />,
)
