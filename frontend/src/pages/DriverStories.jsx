import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import { Icon } from '../components/Icon.jsx'
import VideoCard, { PodcastPlayers } from '../components/VideoCard.jsx'
import { liveShorts, liveEpisodes, PODCAST_PLAYERS } from '../data/driverStories.js'
import { CONTACT } from '../lib/contact.js'

// ARCHIVED: this page is only routed when DRIVER_STORIES_LIVE is true (src/lib/features.js).
// The videos come from src/data/driverStories.js; a section with no videos is left out.
export default function DriverStories() {
  const shorts = liveShorts()
  const episodes = liveEpisodes()
  return (
    <Page
      title="Driver Stories: Owner-Operator Videos | FiveWheels"
      description="Short clips and longer episodes from owner-operators and small fleets who dispatch with FiveWheels."
      crumbs={[['Driver stories', '/driver-stories']]}
    >
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Driver stories</span>
          </nav>
          <h1>Hear it from the cab</h1>
          <p className="lead">Short clips. Long conversations. Real carriers.</p>
        </div>
      </section>

      {shorts.length > 0 && (
        <section className="sec sec--angle s-dark" aria-labelledby="sv-h">
          <div className="container">
            <div className="sec-head">
              <h2 id="sv-h">Short clips <span className="u-red">(under two minutes)</span></h2>
            </div>
            <div className="grid g3">
              {shorts.map((v, i) => <VideoCard key={v.youtubeId + i} video={v} type="Short" index={i} />)}
            </div>
          </div>
        </section>
      )}

      {(episodes.length > 0 || PODCAST_PLAYERS.spotify || PODCAST_PLAYERS.apple) && (
        <section className="sec sec--angle s-steel" aria-labelledby="pod-h">
          <div className="container">
            <div className="sec-head">
              <h2 id="pod-h">The <span className="u-red">podcast</span></h2>
              <p className="lead">Longer conversations about rates, lanes and running a small operation.</p>
            </div>
            {episodes.length > 0 && (
              <div className="grid g3">
                {episodes.map((v, i) => <VideoCard key={v.youtubeId + i} video={v} type="Podcast" index={i} />)}
              </div>
            )}
            <PodcastPlayers players={PODCAST_PLAYERS} />
          </div>
        </section>
      )}

      <section className="sec sec--angle s-paper" aria-labelledby="share-h">
        <div className="container two-col">
          <div>
            <h2 id="share-h">Got a story <span className="u-red">to share?</span></h2>
            <p className="lead">We feature carriers who dispatch with us. Tell your dispatcher you are interested.</p>
          </div>
          <div className="btn-row">
            <Link to="/contact" className="btn btn--dark">Contact Us <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="sec sec--angle s-steel" aria-labelledby="band-h">
        <div className="container cta" style={{ alignItems: 'center' }}>
          <div>
            <h2 id="band-h">Ready to hand off the load search?</h2>
            <p className="lead">Call a dispatcher or send your details. No contract, no setup fees.</p>
          </div>
          <div className="btn-row">
            <Link to="/contact#start" className="btn">Request Your Free Load List <Icon name="arrow" /></Link>
            <a className="btn btn--outline" href={CONTACT.phoneHref}><Icon name="phone" /> Call {CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </Page>
  )
}
