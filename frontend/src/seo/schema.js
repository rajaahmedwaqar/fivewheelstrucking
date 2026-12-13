import { SITE, abs } from './site.js'

// JSON-LD builders. Everything here comes from facts already stated on the website; nothing is invented.
// Telephone, email, address and social profiles are only included once they are filled in SITE.verified.

export const ORG_ID = abs('/') + '#organization'
export const SITE_ID = abs('/') + '#website'

export function organizationNode() {
  const v = SITE.verified
  const node = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: abs('/'),
    logo: { '@type': 'ImageObject', url: abs(SITE.logo), width: SITE.logoWidth, height: SITE.logoHeight },
    image: abs(SITE.image),
    description: SITE.description,
    areaServed: { '@type': 'AdministrativeArea', name: SITE.areaServed },
  }
  if (v.email || v.telephone) {
    node.contactPoint = { '@type': 'ContactPoint', contactType: 'customer service', ...(v.telephone && { telephone: v.telephone }), ...(v.email && { email: v.email }), availableLanguage: 'English' }
  }
  if (v.address) node.address = { '@type': 'PostalAddress', ...v.address }
  if (v.sameAs?.length) node.sameAs = v.sameAs
  return node
}

// Home page: Organization + WebSite in one graph (declared once, referenced by @id elsewhere).
export function homeGraph() {
  return [{
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      { '@type': 'WebSite', '@id': SITE_ID, url: abs('/'), name: SITE.name, description: SITE.description, inLanguage: SITE.language, publisher: { '@id': ORG_ID } },
    ],
  }]
}

// crumbs: [[name, path], ...] from the home page down to the current page.
export function breadcrumbs(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
  }
}

export function serviceNode() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': abs('/services') + '#service',
    serviceType: 'Truck dispatch',
    name: 'Truck dispatch for owner-operators and small fleets',
    url: abs('/services'),
    provider: { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: abs('/') },
    areaServed: { '@type': 'AdministrativeArea', name: SITE.areaServed },
    audience: { '@type': 'BusinessAudience', audienceType: 'Owner-operators, small fleets and new motor carrier authorities' },
    description: 'Load search and booking, rate negotiation, broker vetting, paperwork and invoicing, detention and TONU follow-up, and 24/7 support. FiveWheels does not own trucks or haul freight.',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Dispatch services',
      itemListElement: ['Load search and booking', 'Rate negotiation', 'Broker vetting', 'Paperwork and invoicing', 'Detention and TONU follow-up', '24/7 support']
        .map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
    },
  }
}

export function articleNode({ path, headline, description, datePublished, dateModified }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    inLanguage: SITE.language,
    image: abs(SITE.image),
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(path) },
    author: { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: abs('/') },
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, logo: { '@type': 'ImageObject', url: abs(SITE.logo) } },
  }
}
