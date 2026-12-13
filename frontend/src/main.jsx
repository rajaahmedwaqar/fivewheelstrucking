import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production pages arrive prerendered (see scripts/prerender.mjs): attach to the existing HTML instead of redrawing it.
// In `npm run dev` the root is empty and the app renders normally.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
