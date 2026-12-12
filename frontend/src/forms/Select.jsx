import { useEffect, useRef, useState } from 'react'

// Accessible listbox that replaces the native <select> (same markup/classes as the original design's custom select).
export default function Select({ id, name, value, onChange, onBlur, options, placeholder = 'Select…', labelId, invalid }) {
  const wrapRef = useRef(null)
  const btnRef = useRef(null)
  const listRef = useRef(null)
  const typed = useRef({ q: '', t: 0 })
  const [open, setOpen] = useState(false)
  const [up, setUp] = useState(false)
  const [active, setActive] = useState(-1)

  // index 0 is the placeholder option, like the original <option value="">
  const all = [{ value: '', label: placeholder }, ...options.map((o) => ({ value: o, label: o }))]
  const sel = Math.max(0, all.findIndex((o) => o.value === value))
  const isPlaceholder = value === ''

  const doOpen = () => {
    if (open) return
    const r = btnRef.current.getBoundingClientRect()
    const room = window.innerHeight - r.bottom
    const need = Math.min(280, all.length * 46) + 12
    setUp(room < need && r.top > room)
    setActive(sel)
    setOpen(true)
  }
  const doClose = () => setOpen(false)
  const choose = (i) => {
    if (all[i].value !== value) onChange(all[i].value)
    doClose()
  }

  // keep the active option scrolled into view
  useEffect(() => {
    if (!open || active < 0 || !listRef.current) return
    const li = listRef.current.children[active]
    if (!li) return
    const top = li.offsetTop, bot = top + li.offsetHeight, list = listRef.current
    if (top < list.scrollTop) list.scrollTop = top
    else if (bot > list.scrollTop + list.clientHeight) list.scrollTop = bot - list.clientHeight
  }, [open, active])

  // click outside closes
  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!wrapRef.current.contains(e.target)) doClose() }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  const onKeyDown = (e) => {
    const k = e.key
    if (k === 'ArrowDown' || k === 'ArrowUp') {
      e.preventDefault()
      if (!open) doOpen(); else setActive((a) => Math.max(0, Math.min(all.length - 1, a + (k === 'ArrowDown' ? 1 : -1))))
    } else if (k === 'Home' || k === 'End') {
      e.preventDefault(); if (!open) doOpen(); setActive(k === 'Home' ? 0 : all.length - 1)
    } else if (k === 'PageDown' || k === 'PageUp') {
      if (open) { e.preventDefault(); setActive((a) => Math.max(0, Math.min(all.length - 1, a + (k === 'PageDown' ? 5 : -5)))) }
    } else if (k === 'Enter' || k === ' ') {
      e.preventDefault(); if (open) choose(active); else doOpen()
    } else if (k === 'Escape') {
      if (open) { e.preventDefault(); e.stopPropagation(); doClose() }
    } else if (k === 'Tab') {
      if (open) choose(active)
    } else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { // type-ahead
      const t = typed.current
      t.q += k.toLowerCase(); clearTimeout(t.timer); t.timer = setTimeout(() => { t.q = '' }, 600)
      const from = open ? active : sel
      for (let j = 1; j <= all.length; j++) {
        const idx = t.q.length > 1 ? (from + j - 1 + all.length) % all.length : (from + j) % all.length
        if (all[idx].label.toLowerCase().startsWith(t.q)) { if (open) setActive(idx); else choose(idx); break }
      }
    }
  }

  const listId = `${id}-list`
  return (
    <div className={'fwsel' + (open ? ' is-open' : '') + (up ? ' is-up' : '')} ref={wrapRef}>
      <button
        type="button" id={`${id}-btn`} name={name} ref={btnRef}
        className={'fwsel__btn' + (isPlaceholder ? ' is-placeholder' : '')}
        role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
        aria-labelledby={labelId ? `${labelId} ${id}-btn` : undefined}
        aria-activedescendant={open && active >= 0 ? `${id}-o${active}` : undefined}
        aria-invalid={invalid ? 'true' : 'false'}
        onClick={() => (open ? doClose() : doOpen())}
        onBlur={() => { doClose(); onBlur?.() }}
        onKeyDown={onKeyDown}
      >
        <span className="fwsel__val">{all[sel].label}</span>
        <svg className="fwsel__chev" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
          <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul
        className="fwsel__list" id={listId} role="listbox" tabIndex={-1} hidden={!open} ref={listRef}
        aria-labelledby={labelId}
        onMouseDown={(e) => e.preventDefault()} /* keep focus on the button */
      >
        {all.map((o, i) => (
          <li
            key={o.label} id={`${id}-o${i}`} role="option" aria-selected={i === sel}
            className={'fwsel__opt' + (o.value === '' ? ' is-placeholder' : '') + (i === active ? ' is-active' : '')}
            onClick={() => { choose(i); btnRef.current.focus() }}
            onMouseMove={() => { if (i !== active) setActive(i) }}
          >{o.label}</li>
        ))}
      </ul>
    </div>
  )
}
