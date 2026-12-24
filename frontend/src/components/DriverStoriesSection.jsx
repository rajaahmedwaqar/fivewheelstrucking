import { Link } from 'react-router-dom'
import VideoCard, { PodcastPlayers } from './VideoCard.jsx'
import { Icon } from './Icon.jsx'
import { DRIVER_STORIES_LIVE } from '../lib/features.js'
import { homeStories, PODCAST_PLAYERS } from '../data/driverStories.js'

// Home page "Driver stories" section. Renders nothing while archived (DRIVER_STORIES_LIVE = false)
// or while no video has a YouTube ID yet.
export default function DriverStoriesSection() {
  const videos = homeStories()
  if (!DRIVER_STORIES_LIVE || !videos.length) return null
  return (
    <section className="sec sec--angle s-steel" id="stories" aria-labelledby="vid-h">
      <div className="container">
        <div className="sec-head">
          <p className="eyebrow" style={{ color: 'var(--amber)' }}>Driver stories</p>
          <h2 id="vid-h">Hear it from <span className="u-red">the cab</span></h2>
          <p className="lead">Short clips and longer conversations with carriers who dispatch with FiveWheels.</p>
        </div>
        <div className="grid g3">
          {videos.map((v, i) => <VideoCard key={v.youtubeId + i} video={v} type={v.type} index={i} />)}
        </div>
        <PodcastPlayers players={PODCAST_PLAYERS} />
        <p style={{ marginTop: '2rem' }}>
          <Link to="/driver-stories" className="link-arrow">All stories and episodes <Icon name="arrow" /></Link>
        </p>
      </div>
    </section>
  )
}
