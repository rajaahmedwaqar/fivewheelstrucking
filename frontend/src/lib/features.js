// Parts of the site that are built but switched off until their content is real.
//
// DRIVER_STORIES_LIVE: the "Driver stories" videos (home page section, the /driver-stories page and its footer link).
// While false, none of it is shown, /driver-stories answers "page not found" and it is left out of the sitemap.
// To go live: add the real videos in src/data/driverStories.js, set this to true, then rebuild (npm run build).
// PRIVACY: the video and podcast players come from YouTube, Spotify and Apple, which can set cookies or track
// visitors once a player is opened. Before going live, update the "Cookies and analytics" section of the privacy
// policy (src/pages/Privacy.jsx), which currently says the site uses no cookies or outside scripts, and check
// whether a cookie consent notice is needed for your visitors.
export const DRIVER_STORIES_LIVE = false

// TEAM_LIVE: the "Meet your dispatchers" section on the About page. While false, it is not shown at all.
// To go live: add the real names (and optionally roles, years and photos) in src/data/team.js, set this to true,
// then rebuild (npm run build).
export const TEAM_LIVE = false

// TERMS_LIVE: the Terms of service page and its footer links. While false, /terms answers "page not found", it is
// left out of the sitemap and the footer shows only the Privacy policy. The page text stays in src/pages/Terms.jsx.
// To go live: have the terms reviewed, set this to true, then rebuild (npm run build).
export const TERMS_LIVE = false
