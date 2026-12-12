import { useEffect } from 'react'

// Sets the per-page <title>, meta description and optional JSON-LD, as each original HTML page did.
export default function Page({ title, description, jsonLd, children }) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : ''
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    const scripts = (ld ? JSON.parse(ld) : []).map((obj) => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.text = JSON.stringify(obj)
      document.head.appendChild(s)
      return s
    })
    return () => scripts.forEach((s) => s.remove())
  }, [title, description, ld])
  return <>{children}</>
}
