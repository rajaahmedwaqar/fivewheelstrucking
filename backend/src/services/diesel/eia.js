// U.S. Energy Information Administration - weekly "No 2 Diesel Retail Prices" (on-highway, dollars per gallon).
// This is the RETAIL series (what drivers pay at the pump). It is NOT crude oil and NOT wholesale/spot diesel.
// Source: the official EIA history pages, parsed strictly. If EIA changes the layout, validation fails and the
// sync reports an error while the previously stored prices stay untouched.

export const EIA_BASE = 'https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=W&n=pet&s='
export const EIA_HOME = 'https://www.eia.gov/'
export const EIA_US_PAGE = EIA_BASE + 'EMD_EPD2D_PTE_NUS_DPG'

// `title` is what the page <title> must contain: this guards against pointing at the wrong series.
export const SERIES = [
  { id: 'EMD_EPD2D_PTE_NUS_DPG', key: 'US', geography: 'U.S.', title: 'U.S. No 2 Diesel Retail Prices', national: true },
  { id: 'EMD_EPD2D_PTE_R10_DPG', key: 'EAST_COAST', geography: 'East Coast', title: 'East Coast No 2 Diesel Retail Prices' },
  { id: 'EMD_EPD2D_PTE_R20_DPG', key: 'MIDWEST', geography: 'Midwest', title: 'Midwest No 2 Diesel Retail Prices' },
  { id: 'EMD_EPD2D_PTE_R30_DPG', key: 'GULF_COAST', geography: 'Gulf Coast', title: 'Gulf Coast No 2 Diesel Retail Prices' },
  { id: 'EMD_EPD2D_PTE_R40_DPG', key: 'ROCKY_MOUNTAIN', geography: 'Rocky Mountain', title: 'Rocky Mountain No 2 Diesel Retail Prices' },
  { id: 'EMD_EPD2D_PTE_R50_DPG', key: 'WEST_COAST', geography: 'West Coast', title: 'West Coast No 2 Diesel Retail Prices' },
]

const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 }
const MIN_PRICE = 0.5
const MAX_PRICE = 15

const clean = (s) => s.replace(/&nbsp;/g, ' ').replace(/<[^>]*>/g, '').trim()

function isoDate(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d))
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null // e.g. 02/30
  return dt.toISOString().slice(0, 10)
}

// Returns observations sorted oldest -> newest: [{ observation_date: 'YYYY-MM-DD', price: 5.286 }]
export function parseEiaWeekly(html, series) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? ''
  if (!title.includes(series.title) || !/Dollars per Gallon/i.test(title)) {
    throw new Error(`EIA page is not the expected series "${series.title}" (got "${clean(title).slice(0, 80)}")`)
  }

  const obs = new Map()
  for (const row of html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
    const cells = [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => clean(m[1]))
    const label = cells[0]?.match(/^(\d{4})-([A-Za-z]{3})$/)
    if (!label || cells.length < 3) continue
    const year = Number(label[1]), month = MONTHS[label[2]]
    for (let i = 1; i + 1 < cells.length; i += 2) {
      const [d, p] = [cells[i], cells[i + 1]]
      if (!d && !p) continue // empty week slot
      const dm = d.match(/^(\d{2})\/(\d{2})$/)
      if (!dm || !/^\d+\.\d{3}$/.test(p)) throw new Error(`EIA table has an unreadable cell ("${d}" / "${p}")`)
      let y = year
      if (Number(dm[1]) === 12 && month === 1) y -= 1 // a late-December week listed under January
      if (Number(dm[1]) === 1 && month === 12) y += 1
      const date = isoDate(y, Number(dm[1]), Number(dm[2]))
      const price = Number(p)
      if (!date) throw new Error(`EIA table has an invalid date "${d}" in ${label[0]}`)
      if (!(price >= MIN_PRICE && price <= MAX_PRICE)) throw new Error(`EIA price ${p} on ${date} is outside the plausible range`)
      obs.set(date, price)
    }
  }

  const list = [...obs].map(([observation_date, price]) => ({ observation_date, price })).sort((a, b) => a.observation_date.localeCompare(b.observation_date))
  if (list.length < 100) throw new Error(`EIA page returned only ${list.length} observations (expected hundreds)`)
  return list
}

// Keep only the most recent `weeks` observations (the history we store/backfill).
export const recent = (list, weeks) => list.slice(-weeks)
