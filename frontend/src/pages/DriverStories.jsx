import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'
import { useVideoModal } from '../hooks/useVideoModal.js'

export default function DriverStories() {
  const { openVideo } = useVideoModal()

  return (
    <Page
      title="Driver Stories: Owner-Operator Videos | FiveWheels"
      description="Short clips and longer episodes from owner-operators and small fleets who dispatch with FiveWheels."
      crumbs={[['Driver stories','/driver-stories']]}
      noindex
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>Driver stories</span>
</nav>
<h1>Hear it from the cab</h1>
<p className="lead">Short clips. Long conversations. Real carriers.</p>
</div>
</section>
<section className="sec sec--angle s-dark" aria-labelledby="sv-h">
<div className="container">
<div className="sec-head">
<h2 id="sv-h">Short clips <span className="u-red">(under two minutes)</span>
</h2>
</div>
<div className="grid g3">
<div className="reveal" style={{ "--i": "0" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_1", "From one truck to three")}>
<span className="vcard__thumb">
<span className="vcard__type">Short</span>
<span className="vcard__play">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-play" />
</svg>
</span>
<span className="vcard__dur">1:45</span>
</span>{" "}<span className="vcard__body">
<span className="vcard__title">From one truck to three</span>
<span className="vcard__desc">A reefer owner-operator on growing without drowning in paperwork.</span>
</span>
</button>
</div>
<div className="reveal" style={{ "--i": "1" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_2", "Why I stopped chasing the load board")}>
<span className="vcard__thumb">
<span className="vcard__type">Short</span>
<span className="vcard__play">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-play" />
</svg>
</span>
<span className="vcard__dur">1:20</span>
</span>{" "}<span className="vcard__body">
<span className="vcard__title">Why I stopped chasing the load board</span>
<span className="vcard__desc">A flatbed driver on handing the search to a dispatcher.</span>
</span>
</button>
</div>
<div className="reveal" style={{ "--i": "2" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_3", "My first 30 days on a new authority")}>
<span className="vcard__thumb">
<span className="vcard__type">Short</span>
<span className="vcard__play">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-play" />
</svg>
</span>
<span className="vcard__dur">2:00</span>
</span>{" "}<span className="vcard__body">
<span className="vcard__title">My first 30 days on a new authority</span>
<span className="vcard__desc">What a new MC really goes through, and what helped.</span>
</span>
</button>
</div>
<div className="reveal" style={{ "--i": "0" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_4", "Detention pay, explained by a driver")}>
<span className="vcard__thumb">
<span className="vcard__type">Short</span>
<span className="vcard__play">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-play" />
</svg>
</span>
<span className="vcard__dur">1:35</span>
</span>{" "}<span className="vcard__body">
<span className="vcard__title">Detention pay, explained by a driver</span>
<span className="vcard__desc">What to log at the dock and how to get paid for waiting.</span>
</span>
</button>
</div>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="pod-h">
<div className="container">
<div className="sec-head">
<h2 id="pod-h">The <span className="u-red">podcast</span>
</h2>
<p className="lead">Longer conversations about rates, lanes and running a small operation.</p>
</div>
<div className="grid g3">
<div className="reveal" style={{ "--i": "0" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_1", "Ep. 12, Rates, lanes and leverage")}>
<span className="vcard__thumb">
<span className="vcard__type vcard__type--pod">Podcast</span>
<span className="vcard__play">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-play" />
</svg>
</span>
<span className="vcard__dur">38:10</span>
</span>{" "}<span className="vcard__body">
<span className="vcard__title">Ep. 12, Rates, lanes and leverage</span>
<span className="vcard__desc">Negotiating freight rates as a small carrier.</span>
</span>
</button>
</div>
<div className="reveal" style={{ "--i": "1" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_2", "Ep. 11, Running a small fleet")}>
<span className="vcard__thumb">
<span className="vcard__type vcard__type--pod">Podcast</span>
<span className="vcard__play">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-play" />
</svg>
</span>
<span className="vcard__dur">44:25</span>
</span>{" "}<span className="vcard__body">
<span className="vcard__title">Ep. 11, Running a small fleet</span>
<span className="vcard__desc">Dispatch, drivers and cash flow in a five-truck operation.</span>
</span>
</button>
</div>
<div className="reveal" style={{ "--i": "2" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_3", "Ep. 10, Cash flow for small carriers")}>
<span className="vcard__thumb">
<span className="vcard__type vcard__type--pod">Podcast</span>
<span className="vcard__play">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-play" />
</svg>
</span>
<span className="vcard__dur">41:00</span>
</span>{" "}<span className="vcard__body">
<span className="vcard__title">Ep. 10, Cash flow for small carriers</span>
<span className="vcard__desc">Factoring, fuel advances and the first 90 days.</span>
</span>
</button>
</div>
<div className="reveal" style={{ "--i": "0" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_4", "Ep. 9, Dealing with detention")}>
<span className="vcard__thumb">
<span className="vcard__type vcard__type--pod">Podcast</span>
<span className="vcard__play">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-play" />
</svg>
</span>
<span className="vcard__dur">36:40</span>
</span>{" "}<span className="vcard__body">
<span className="vcard__title">Ep. 9, Dealing with detention</span>
<span className="vcard__desc">What the dock does to your day, and how to get paid.</span>
</span>
</button>
</div>
</div>
<div className="pod-row">
<div className="embed-ph">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-mic" />
</svg>
<div>
<h4>Spotify player goes here</h4>
<p>Paste your Spotify show embed here.</p>
</div>
</div>
<div className="embed-ph">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-mic" />
</svg>
<div>
<h4>Apple Podcasts player goes here</h4>
<p>Paste your Apple Podcasts embed here.</p>
</div>
</div>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" aria-labelledby="share-h">
<div className="container two-col">
<div>
<h2 id="share-h">Got a story <span className="u-red">to share?</span>
</h2>
<p className="lead">We feature carriers who dispatch with us. Tell your dispatcher you are interested.</p>
</div>
<div className="btn-row">
<Link to="/contact" className="btn btn--dark">Contact Us <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="band-h">
<div className="container cta" style={{ "alignItems": "center" }}>
<div>
<h2 id="band-h">Ready to hand off the load search?</h2>
<p className="lead">Call a dispatcher or send your details. No contract, no setup fees.</p>
</div>
<div className="btn-row">
<Link to="/contact#start" className="btn">Request Your Free Load List <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
<a className="btn btn--outline" href="tel:+18005550100">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-phone" />
</svg> Call (800) 555-0100</a>
</div>
</div>
</section> 
    </Page>
  )
}
