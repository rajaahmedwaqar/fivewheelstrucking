import { useEffect } from 'react'

// Ports the page behaviours of the original main.js that act on page content:
// hero video, scroll reveal, count-up numbers, and the scrolling "steps" line.
// Re-runs on every route change because each route renders new content.
export default function useSiteEffects(pathname) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s))
    const cleanups = []

    /* Hero video: only on desktop, motion allowed, no data-saver. Otherwise the poster stays. */
    const v = document.querySelector('.hero__video')
    if (v) {
      const conn = navigator.connection || {}
      if (window.matchMedia('(min-width:768px)').matches && !reduce && !conn.saveData) {
        // Start the video only once the page has finished loading and the browser is idle,
        // so downloading and decoding it never competes with hydration or the first paint.
        const onPlaying = () => v.classList.add('is-playing')
        const start = () => {
          $$('source[data-src]', v).forEach((s) => { s.src = s.getAttribute('data-src') })
          v.load()
          v.addEventListener('playing', onPlaying)
          v.play()?.catch(() => {})
        }
        let idle, timer
        const schedule = () => {
          if ('requestIdleCallback' in window) idle = window.requestIdleCallback(start, { timeout: 2500 })
          else timer = window.setTimeout(start, 600)
        }
        if (document.readyState === 'complete') schedule()
        else window.addEventListener('load', schedule, { once: true })
        cleanups.push(() => {
          window.removeEventListener('load', schedule)
          if (idle) window.cancelIdleCallback(idle)
          clearTimeout(timer)
          v.removeEventListener('playing', onPlaying)
        })
      }
    }

    /* Scroll reveal */
    const revealEls = $$('.reveal')
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in', 'in-view'); io.unobserve(e.target) } })
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
      revealEls.forEach((el) => io.observe(el))
      cleanups.push(() => io.disconnect())
    } else {
      revealEls.forEach((el) => el.classList.add('in', 'in-view'))
    }

    /* Count-up: any [data-count="N"] (optional data-prefix / data-suffix / data-decimals) counts 0 -> N when 50% visible.
       No page uses it yet (the stats band was removed until there is real data). */
    const fmt = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
    const setNum = (el, val) => { el.textContent = (el.dataset.prefix || '') + fmt(val, +el.dataset.decimals || 0) + (el.dataset.suffix || '') }
    const counters = $$('[data-count]')
    if (!reduce && 'IntersectionObserver' in window) {
      const co = new IntersectionObserver((es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return
          co.unobserve(e.target)
          const el = e.target, end = +el.dataset.count, dur = 1600
          let t0 = null
          const tick = (ts) => {
            t0 ??= ts
            const k = Math.min((ts - t0) / dur, 1)
            setNum(el, end * (1 - Math.pow(1 - k, 3)))
            if (k < 1) requestAnimationFrame(tick); else setNum(el, end)
          }
          requestAnimationFrame(tick)
        })
      }, { threshold: 0.5 })
      counters.forEach((el) => { setNum(el, 0); co.observe(el) })
      cleanups.push(() => co.disconnect())
    } else counters.forEach((el) => setNum(el, +el.dataset.count))

    /* Steps: the line draws as you scroll */
    $$('.steps').forEach((steps) => {
      const items = $$('.step', steps)
      if (reduce) { steps.style.setProperty('--p', 1); items.forEach((i) => i.classList.add('is-on')); return }
      let ticking = false
      const update = () => {
        ticking = false
        const r = steps.getBoundingClientRect(), vh = window.innerHeight
        const p = Math.min(Math.max((vh * 0.72 - r.top) / (r.height + vh * 0.1), 0), 1)
        steps.style.setProperty('--p', p.toFixed(3))
        items.forEach((it, i) => it.classList.toggle('is-on', p >= i / items.length + 0.02 || (i === 0 && p > 0)))
      }
      const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
      window.addEventListener('scroll', req, { passive: true })
      window.addEventListener('resize', req)
      update()
      cleanups.push(() => { window.removeEventListener('scroll', req); window.removeEventListener('resize', req) })
    })

    return () => cleanups.forEach((fn) => fn())
  }, [pathname])
}
