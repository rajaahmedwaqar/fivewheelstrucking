import { createElement, lazy, useState } from 'react'

// A page whose code is its own file, downloaded only when needed (smaller first download on every page).
//  - preload() fetches the code; once it has arrived the page renders immediately, with no loading state.
//  - The prerender and the first hydration always call preload() first, so the HTML is complete and hydration matches.
//  - If a page is opened before its code has arrived, it falls back to React.lazy (wrapped in <Suspense> in Layout).
// The choice is fixed when the page mounts, so a page is never remounted (its state is never lost) mid-visit.
export function lazyPage(load) {
  let Component = null
  let pending = null
  const preload = () => (pending ??= load().then((m) => { Component = m.default; return Component }))
  const Lazy = lazy(() => preload().then((C) => ({ default: C })))
  function Page() {
    const [C] = useState(() => Component || Lazy)
    return createElement(C)
  }
  Page.preload = preload
  return Page
}
