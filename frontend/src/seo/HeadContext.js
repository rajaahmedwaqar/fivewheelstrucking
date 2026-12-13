import { createContext } from 'react'

// Used only while prerendering: the build script provides { set(meta) } and each <Page> reports its metadata through it.
export const HeadContext = createContext(null)
