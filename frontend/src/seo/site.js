// Single source of truth for site-wide SEO facts. Only facts that are verified belong here:
// anything still a placeholder on the site (social profiles) is deliberately left
// out of structured data until the business confirms it. Fill the `verified` fields below once they are real.

// The public origin, no trailing slash: the business's domain, without "www." (www.fivewheelstrucking.com should
// 301-redirect here; see CANONICAL_HOST in backend/.env.example). VITE_SITE_URL overrides it, e.g. for a staging copy.
const PRODUCTION_URL = 'https://fivewheelstrucking.com'
export const SITE_URL = (import.meta.env.VITE_SITE_URL || PRODUCTION_URL).replace(/\/+$/, '')
export const SITE_URL_IS_PLACEHOLDER = /\.example$|localhost|127\.0\.0\.1/.test(new URL(SITE_URL).hostname)

export const SITE = {
  name: 'FiveWheels Trucking',
  shortName: 'FiveWheels',
  locale: 'en_US',
  language: 'en',
  description: 'Truck dispatch service for owner-operators and small fleets: load search, rate negotiation, broker vetting, paperwork and invoicing. FiveWheels does not own trucks or haul freight.',
  logo: '/assets/logo.jpeg',
  logoWidth: 1600,
  logoHeight: 900,
  image: '/assets/og-image.jpg',
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: 'FiveWheels Trucking: truck dispatch for owner-operators and small fleets',
  // The site says it dispatches carriers across the lower 48 (Northeast, Midwest, South and West).
  areaServed: 'Contiguous United States',
  // Fill these in ONLY when verified; they are then added to the Organization schema.
  verified: {
    telephone: '+1-929-408-9954',
    email: 'dispatch@fivewheelstrucking.com',
    address: { streetAddress: '1928 Kings Highway', addressLocality: 'Brooklyn', addressRegion: 'NY', postalCode: '11229', addressCountry: 'US' },
    sameAs: [],        // real social profile URLs
  },
}

export const abs = (path) => SITE_URL + (path === '/' ? '/' : path)
