// "Meet your dispatchers" (About page). Archived until real details are added: see TEAM_LIVE in src/lib/features.js.
//
// Add one entry per dispatcher. Only entries with a name are shown.
//   name   'Jane Smith'
//   role   'Senior dispatcher'
//   years  '8 years in dispatching'  (any short text; leave '' to hide)
//   photo  '/assets/team/jane.jpg'   (put the image in frontend/public/assets/team/; leave '' for no photo)
export const TEAM = [
  { name: '', role: '', years: '', photo: '' },
  { name: '', role: '', years: '', photo: '' },
  { name: '', role: '', years: '', photo: '' },
]

// Optional sentence under the "Meet your dispatchers" heading. Leave '' to show no sentence.
export const TEAM_INTRO = ''

export const liveTeam = () => TEAM.filter((m) => m.name.trim())
