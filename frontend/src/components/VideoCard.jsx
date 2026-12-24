import { Icon } from './Icon.jsx'
import { useVideoModal } from '../hooks/useVideoModal.js'
import { embedUrl } from '../data/driverStories.js'

// One video card (same markup as the original design). Clicking it plays the video in the site's video window.
export default function VideoCard({ video, type = 'Short', index = 0 }) {
  const { openVideo } = useVideoModal()
  return (
    <div className="reveal" style={{ '--i': String(index % 3) }}>
      <button className="vcard" type="button" onClick={() => openVideo(embedUrl(video.youtubeId), video.title)}>
        <span className="vcard__thumb">
          <span className={'vcard__type' + (type === 'Podcast' ? ' vcard__type--pod' : '')}>{type}</span>
          <span className="vcard__play"><Icon name="play" /></span>
          {video.duration && <span className="vcard__dur">{video.duration}</span>}
        </span>{' '}
        <span className="vcard__body">
          <span className="vcard__title">{video.title}</span>
          <span className="vcard__desc">{video.desc}</span>
        </span>
      </button>
    </div>
  )
}

// Spotify / Apple Podcasts players, only the ones that have an embed address.
export function PodcastPlayers({ players }) {
  const list = [['spotify', 'Spotify'], ['apple', 'Apple Podcasts']].filter(([k]) => players[k])
  if (!list.length) return null
  return (
    <div className="pod-row" aria-label="Podcast players">
      {list.map(([k, name]) => (
        <iframe
          key={k} src={players[k]} title={`FiveWheels podcast on ${name}`} loading="lazy"
          style={{ width: '100%', height: k === 'apple' ? 175 : 152, border: 0, borderRadius: 12 }}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        />
      ))}
    </div>
  )
}
