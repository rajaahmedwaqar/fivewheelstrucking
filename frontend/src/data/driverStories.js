// Driver Stories videos. ARCHIVED: nothing here is shown until DRIVER_STORIES_LIVE is true in src/lib/features.js.
//
// To publish a video, paste its YouTube video ID into `youtubeId` (the part after "watch?v=" in the link,
// e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ -> 'dQw4w9WgXcQ') and replace the title, description and
// length with the real ones. Only entries with a youtubeId are shown; delete the ones you do not need.
// The titles and descriptions below are layout examples from the original design, not real stories.

// Short clips (under two minutes). All are shown on the Driver Stories page; the home page shows these first.
export const SHORTS = [
  { youtubeId: '', title: 'From one truck to three', desc: 'A reefer owner-operator on growing without drowning in paperwork.', duration: '1:45' },
  { youtubeId: '', title: 'Why I stopped chasing the load board', desc: 'A flatbed driver on handing the search to a dispatcher.', duration: '1:20' },
  { youtubeId: '', title: 'My first 30 days on a new authority', desc: 'What a new MC really goes through, and what helped.', duration: '2:00' },
  { youtubeId: '', title: 'Detention pay, explained by a driver', desc: 'What to log at the dock and how to get paid for waiting.', duration: '1:35' },
]

// Podcast episodes (video versions on YouTube). All are shown on the Driver Stories page.
export const EPISODES = [
  { youtubeId: '', title: 'Ep. 12, Rates, lanes and leverage', desc: 'Negotiating freight rates as a small carrier.', duration: '38:10' },
  { youtubeId: '', title: 'Ep. 11, Running a small fleet', desc: 'Dispatch, drivers and cash flow in a five-truck operation.', duration: '44:25' },
  { youtubeId: '', title: 'Ep. 10, Cash flow for small carriers', desc: 'Factoring, fuel advances and the first 90 days.', duration: '41:00' },
  { youtubeId: '', title: 'Ep. 9, Dealing with detention', desc: 'What the dock does to your day, and how to get paid.', duration: '36:40' },
]

// Optional podcast players. Paste the embed address ("src" of the embed code) from Spotify (Share -> Embed show)
// or Apple Podcasts (Share -> Embed). Leave empty to show no player.
export const PODCAST_PLAYERS = {
  spotify: '', // e.g. https://open.spotify.com/embed/show/XXXXXXXXXXXX
  apple: '', // e.g. https://embed.podcasts.apple.com/us/podcast/your-show/idXXXXXXXXX
}

// Home page: up to six cards, shorts first, then episodes.
const ready = (v) => Boolean(v.youtubeId && v.youtubeId.trim())
export const liveShorts = () => SHORTS.filter(ready)
export const liveEpisodes = () => EPISODES.filter(ready)
export const homeStories = () => [
  ...liveShorts().map((v) => ({ ...v, type: 'Short' })),
  ...liveEpisodes().map((v) => ({ ...v, type: 'Podcast' })),
].slice(0, 6)
export const embedUrl = (id) => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id.trim())}`
