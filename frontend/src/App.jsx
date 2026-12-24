import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { NOT_FOUND, PAGES } from './pages.js'

// The routes are shared with the server-side prerender (entry-server.jsx), which writes one static HTML file per
// path listed in src/seo/routes.js. Pages and their addresses are listed in src/pages.js.
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {PAGES.map(({ path, Page }) => (path === '/'
          ? <Route key={path} index element={<Page />} />
          : <Route key={path} path={path.slice(1)} element={<Page />} />))}
        <Route path="*" element={<NOT_FOUND.Page />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
