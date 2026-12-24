import { TEAM_LIVE } from '../lib/features.js'
import { TEAM_INTRO, liveTeam } from '../data/team.js'

// "Meet your dispatchers" on the About page: the original design's section, filled from src/data/team.js.
// Renders nothing while TEAM_LIVE is false or no dispatcher has a name yet.
export default function TeamSection() {
  const team = liveTeam()
  if (!TEAM_LIVE || !team.length) return null
  return (
    <section className="sec sec--angle s-steel" aria-labelledby="team-h">
      <div className="container">
        <div className="sec-head">
          <h2 id="team-h">Meet your <span className="u-red">dispatchers</span></h2>
          {TEAM_INTRO && <p className="lead">{TEAM_INTRO}</p>}
        </div>
        <div className="grid g3">
          {team.map((m, i) => (
            <article className="card reveal" key={m.name} style={i ? { '--i': String(i % 3) } : undefined}>
              {m.photo && <img className="team-photo" src={m.photo} alt={m.name} loading="lazy" decoding="async" />}
              <h3>{m.name}</h3>
              {(m.role || m.years) && <p className="muted">{[m.role, m.years].filter(Boolean).join(' · ')}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
