import { useEffect, useRef, useState } from 'react'

// A block of ready-to-use text (a log template, a sample message) with a Copy button.
export default function CopyBlock({ label, text }) {
  const [copied, setCopied] = useState(false)
  const preRef = useRef(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // No clipboard access (plain http, older browser): select the text so the reader can copy it themselves.
      const range = document.createRange()
      range.selectNodeContents(preRef.current)
      const sel = window.getSelection()
      sel.removeAllRanges()
      sel.addRange(range)
      try { document.execCommand('copy') } catch { /* the text stays selected */ }
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className="copyblock">
      <div className="copyblock__bar">
        <span>{label}</span>
        <button type="button" className="copyblock__btn" onClick={copy} aria-label={`Copy: ${label}`}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre ref={preRef}>{text}</pre>
      <span className="sr" role="status" aria-live="polite">{copied ? `${label} copied` : ''}</span>
    </div>
  )
}
