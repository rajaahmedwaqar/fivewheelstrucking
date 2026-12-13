import { useContext, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { HeadContext } from '../seo/HeadContext.js'
import { applyHead } from '../seo/head.js'
import { breadcrumbs } from '../seo/schema.js'

// Per-page SEO. Each page declares its title and description once, right here in its own file:
//  - at build time prerender.mjs renders every route and writes these into the static HTML (so crawlers see them
//    without running JavaScript);
//  - in the browser the effect below keeps <head> correct while the visitor navigates.
// crumbs: [[name, path], ...] below the home page; also emitted as BreadcrumbList structured data.
export default function Page({ title, description, jsonLd = [], crumbs, noindex = false, noCanonical = false, ogType = 'website', children }) {
  const { pathname } = useLocation()
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/'
  const ld = crumbs ? [...jsonLd, breadcrumbs([['Home', '/'], ...crumbs])] : jsonLd
  const meta = { path: noCanonical ? null : path, title, description, noindex, ogType, jsonLd: ld }

  const collector = useContext(HeadContext)
  collector?.set(meta) // prerender only: lets the build script read this page's metadata

  const key = JSON.stringify(meta)
  useEffect(() => { applyHead(JSON.parse(key)) }, [key])
  return <>{children}</>
}
