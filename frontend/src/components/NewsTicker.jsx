import useApiData from '../hooks/useApiData.js'
import { getNews } from '../lib/api.js'

const MAX_CHARS = 110 // keep every item a short, one-line news flash

const oneLine = (s) => (s.length <= MAX_CHARS ? s : s.slice(0, MAX_CHARS).replace(/\s+\S*$/, '').replace(/[\s,.;:–—-]+$/, '') + '…')

// "Live news" bar: one short headline per item, nothing else (no images, no dates). Headlines come from the database,
// synced daily from the FreightWaves RSS feed. Each item links to the original article on the publisher's site.
export default function NewsTicker() {
  const { status, data } = useApiData((signal) => getNews(8, signal))
  const articles = data?.articles ?? []

  const links = (hidden) => articles.map((a) => (
    <a
      key={a.id} href={a.url} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}
      title={`${a.title} — ${a.publisher} (opens the original article)`}
    >
      <span>{oneLine(a.title)}</span>
    </a>
  ))

  // Source credit, shown once for the whole feed (taken from the feed itself); each headline also links to its original article.
  const source = articles[0]?.publisher

  return (
    <div className="newsband reveal">
      {source && <span className="newsband__tag" data-placeholder="news-source">Via {source}</span>}
      <div className="newsbar" role="region" aria-label="Live trucking news">
      <div className="newsbar__label"><i aria-hidden="true"></i>Live news</div>
      <div className="newsbar__view">
        <div className="newsbar__track">
          <div className="newsbar__group">
            {status === 'loading' && <span className="newsbar__msg" role="status">Loading the latest trucking news…</span>}
            {status === 'error' && <span className="newsbar__msg" role="status">Trucking news is temporarily unavailable.</span>}
            {status === 'ok' && articles.length === 0 && <span className="newsbar__msg" role="status">No new trucking headlines right now.</span>}
            {links(false)}
          </div>
          {articles.length > 0 && <div className="newsbar__group" aria-hidden="true">{links(true)}</div>}
        </div>
      </div>
      </div>
    </div>
  )
}
