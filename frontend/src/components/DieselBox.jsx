import useApiData from '../hooks/useApiData.js'
import { getDieselHistory, getDieselLatest } from '../lib/api.js'
import { calendarDate, money } from '../lib/format.js'

function Sparkline({ points }) {
  if (points.length < 2) return null
  const w = 200, h = 46, pad = 3
  const prices = points.map((p) => p.price)
  const lo = Math.min(...prices), hi = Math.max(...prices), span = hi - lo || 1
  const xy = points.map((p, i) => [pad + (i / (points.length - 1)) * (w - 2 * pad), h - pad - ((p.price - lo) / span) * (h - 2 * pad)])
  const last = xy.at(-1)
  return (
    <svg
      className="diesel__spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img"
      aria-label={`U.S. diesel price over the last ${points.length} weeks, from ${money(prices[0])} to ${money(prices.at(-1))}`}
    >
      <polyline points={xy.map((p) => p.join(',')).join(' ')} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle cx={last[0]} cy={last[1]} r="3" fill="currentColor" />
    </svg>
  )
}

// Official weekly U.S. average retail on-highway diesel price (EIA), read from the database.
// The price is always shown with its real observation date; an out-of-date price is flagged, never presented as current.
export default function DieselBox() {
  const latest = useApiData((signal) => getDieselLatest(signal))
  const history = useApiData((signal) => getDieselHistory(26, signal))
  const d = latest.data
  const points = history.data?.points ?? []

  let body
  if (latest.status === 'loading') {
    body = <><span className="big">—</span><span role="status">Loading the latest price…</span></>
  } else if (latest.status === 'error' || !d) {
    body = <><span className="big">—</span><span role="status">The diesel price is temporarily unavailable.</span></>
  } else {
    const c = d.change
    body = (
      <>
        <span className="big">{money(d.price)}</span>
        {c && (
          <span className="diesel__chg">
            {c.amount === 0
              ? 'Unchanged'
              : <>{c.amount > 0 ? '▲ Up' : '▼ Down'} {money(Math.abs(c.amount))} ({c.amount > 0 ? '+' : '−'}{Math.abs(c.percent).toFixed(2)}%)</>}
            {d.previous && <> vs. {money(d.previous.price)} on {calendarDate(d.previous.observationDate, false)}</>}
          </span>
        )}
        <span className="diesel__date">Price as of {calendarDate(d.observationDate)}</span>
        {d.isStale && <span className="diesel__stale" role="status">Awaiting the next EIA weekly release. This is the last published price.</span>}
        <Sparkline points={points} />
        <span className="diesel__fine">
          Weekly national average of retail on-highway diesel, not a real-time truck-stop price. Source:{' '}
          <a href={d.source.url} target="_blank" rel="noopener noreferrer">U.S. Energy Information Administration</a>.
        </span>
      </>
    )
  }

  return (
    <aside className="diesel reveal" style={{ '--i': '3' }} aria-label="Diesel price">
      <h3>Diesel price</h3>
      <p className="muted" style={{ margin: 0 }}>U.S. national average, per gallon</p>
      <div className="diesel__ph diesel__ph--live">{body}</div>
    </aside>
  )
}
