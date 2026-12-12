import { useEffect, useState } from 'react'

// Loads data once on mount. status: 'loading' | 'ok' | 'error'. A failure only affects the component that asked:
// the rest of the page is never blocked or broken by it.
export default function useApiData(loader) {
  const [state, setState] = useState({ status: 'loading', data: null })
  useEffect(() => {
    const ac = new AbortController()
    loader(ac.signal)
      .then((data) => setState({ status: 'ok', data }))
      .catch((err) => { if (err.name !== 'AbortError') setState({ status: 'error', data: null }) })
    return () => ac.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- each component passes the same stable call on every render
  }, [])
  return state
}
