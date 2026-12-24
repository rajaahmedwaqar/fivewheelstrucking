// Parts of the site that are built but switched off until their content is real.
//
// DRIVER_STORIES_LIVE: the "Driver stories" videos (home page section, the /driver-stories page and its footer link).
// While false, none of it is shown, /driver-stories answers "page not found" and it is left out of the sitemap.
// To go live: add the real videos in src/data/driverStories.js, set this to true, then rebuild (npm run build).
export const DRIVER_STORIES_LIVE = false
