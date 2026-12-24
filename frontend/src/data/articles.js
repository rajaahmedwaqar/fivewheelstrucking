// The blog's articles in display order (first = shown first). One list feeds the Blog page, the home page's
// "From the blog" cards (the first three), the sitemap and llms.txt. Each article's text is its own page in
// src/pages/articles/ (article 1 is src/pages/BlogRateConfirmation.jsx).
// To add an article: write its page, add an entry here and add its address and file to src/pages.js.
//   title        the headline (H1 and the card title)
//   seoTitle     the browser-tab / search-result title, at most 70 characters
//   description  the search-result description, 70 to 160 characters
//   summary      the one-line text on the cards
//   date         publish date, YYYY-MM-DD
export const ARTICLES = [
  {
    path: '/blog/detention-pay-what-to-log',
    title: 'Detention pay: what to log and when to ask',
    seoTitle: 'Detention Pay: What to Log and When to Ask | FiveWheels',
    description: 'Log five things at every stop and you can claim detention with proof. Includes a copy-ready log and a sample claim message.',
    summary: 'Timestamps win detention claims. Log these five things at every stop.',
    category: 'Paperwork',
    crumb: 'Detention pay',
    date: '2026-12-24',
    readMin: 4,
  },
  {
    path: '/blog/spot-rates-vs-contract-freight',
    title: 'Spot rates vs. contract freight for small carriers',
    seoTitle: 'Spot Rates vs. Contract Freight for Small Carriers | FiveWheels',
    description: 'When chasing the spot market pays off for a small carrier, when contract freight is the safer bet, and how to mix both.',
    summary: 'When chasing the spot market pays off, and when it does not.',
    category: 'Rates',
    crumb: 'Spot vs. contract freight',
    date: '2026-12-24',
    readMin: 4,
  },
  {
    path: '/blog/new-authority-checklist',
    title: 'The new-authority checklist: your first 30 days',
    seoTitle: 'New Authority Checklist: Your First 30 Days | FiveWheels',
    description: 'A week-by-week checklist for new motor carriers: the documents brokers ask for, broker setup, insurance, factoring and what to expect early on.',
    summary: 'What to set up before you book your first load.',
    category: 'New authority',
    crumb: 'New authority checklist',
    date: '2026-12-24',
    readMin: 4,
  },
  {
    path: '/blog/five-signs-a-broker-is-a-bad-bet',
    title: 'Five signs a broker is a bad bet',
    seoTitle: 'Five Signs a Broker Is a Bad Bet | FiveWheels',
    description: 'Slow pay, vague rate cons, pressure to book and two more red flags, with a way to check each one before you haul.',
    summary: 'Slow pay, vague rate cons and other red flags worth walking away from.',
    category: 'Broker vetting',
    crumb: 'Broker red flags',
    date: '2026-12-24',
    readMin: 4,
  },
  {
    path: '/blog/winter-lanes-planning-loads',
    title: 'Winter lanes: planning loads when weather bites',
    seoTitle: 'Winter Lanes: Planning Loads When Weather Bites | FiveWheels',
    description: 'How to plan trip time, price winter risk, check chain and road rules from current sources and protect delivery appointments.',
    summary: 'How to plan and price loads when snow and ice slow everyone down.',
    category: 'Operations',
    crumb: 'Winter lanes',
    date: '2026-12-24',
    readMin: 4,
  },
  {
    path: '/blog/how-to-read-a-rate-confirmation',
    title: 'How to read a rate confirmation before you sign it',
    seoTitle: 'How to Read a Rate Confirmation Before You Sign | FiveWheels',
    description: 'A line-by-line check of the rate confirmation: rate, accessorials, detention, payment terms and the clauses that cost carriers money.',
    summary: 'The details that decide whether a load actually pays, checked line by line.',
    category: 'Carrier tips',
    crumb: 'Rate confirmations',
    date: '2026-12-04',
    readMin: 2,
  },
]

export const article = (path) => {
  const a = ARTICLES.find((x) => x.path === path)
  if (!a) throw new Error(`No article for ${path} in src/data/articles.js`)
  return a
}

// "2026-12-24" -> "Dec 24, 2026", the same on the server and in every browser time zone.
export const formatDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
