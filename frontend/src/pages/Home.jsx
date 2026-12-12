import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'
import LeadForm from '../forms/LeadForm.jsx'
import { useVideoModal } from '../hooks/useVideoModal.js'

export default function Home() {
  const { openVideo } = useVideoModal()

  return (
    <Page
      title="FiveWheels Trucking | Truck Dispatch for Owner-Operators & Small Fleets"
      description="Truck dispatch for owner-operators and small fleets. We find the loads, negotiate rates and handle paperwork. You keep your authority and approve every load."
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "LocalBusiness",
              "@id": "https://www.fivewheelstrucking.example/#business",
              "name": "FiveWheels Trucking",
              "description": "Truck dispatch service for owner-operators and small fleets: load search, rate negotiation, broker vetting, paperwork and invoicing.",
              "url": "https://www.fivewheelstrucking.example/",
              "logo": "https://www.fivewheelstrucking.example/assets/logo.jpeg",
              "image": "https://www.fivewheelstrucking.example/assets/og-image.jpg",
              "telephone": "+1-800-555-0100",
              "email": "dispatch@fivewheelstrucking.example",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Freight Way, Suite 100",
                "addressLocality": "City",
                "addressRegion": "ST",
                "postalCode": "00000",
                "addressCountry": "US"
              },
              "areaServed": {
                "@type": "Country",
                "name": "United States"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday"
                  ],
                  "opens": "00:00",
                  "closes": "23:59"
                }
              ],
              "sameAs": []
            },
            {
              "@type": "Service",
              "@id": "https://www.fivewheelstrucking.example/#service",
              "serviceType": "Truck dispatch",
              "name": "Truck dispatch for owner-operators and small fleets",
              "provider": {
                "@id": "https://www.fivewheelstrucking.example/#business"
              },
              "areaServed": {
                "@type": "Country",
                "name": "United States"
              },
              "audience": {
                "@type": "BusinessAudience",
                "audienceType": "Owner-operators, small fleets and new motor carrier authorities"
              },
              "description": "Load search and booking, rate negotiation, broker vetting, paperwork and invoicing, detention and TONU follow-up, and 24/7 support. FiveWheels does not own trucks or haul freight."
            }
          ]
        }
      ]}
    >
 <section className="hero" aria-labelledby="hero-title">
<div className="road" aria-hidden="true">
</div>
<div className="hero__media" aria-hidden="true">
<img className="hero__poster" src="/assets/hero-poster.jpg" alt="" width="1280" height="720" fetchPriority="high" />
<video className="hero__video" muted loop playsInline autoPlay preload="none" tabIndex="-1">
<source data-src="/assets/hero.webm" type="video/webm" />
<source data-src="/assets/hero.mp4" type="video/mp4" />
</video>
</div>
<div className="hero__streaks" aria-hidden="true">
<i>
</i>
<i>
</i>
<i>
</i>
</div>
<div className="hero__shade" aria-hidden="true">
</div>
<div className="container">
<p className="eyebrow" style={{ "color": "var(--amber)" }}>Truck dispatching for owner-operators &amp; fleets</p>
<h1 id="hero-title">You take the wheel. <span className="accent">We find the deal.</span>
</h1>
<p className="hero__sub">We handle loads, negotiate rates, and manage paperwork so you can focus on driving and earning.</p>
<div className="btn-row">
<a className="btn" href="#start">Get Your Free Load List <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</a>{" "}<a className="btn btn--outline" href="tel:+18005550100">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-phone" />
</svg> Call a Dispatcher: (800) 555-0100<span className="btn__tag" title="Dispatch desk available 24/7">24/7</span>
</a>
</div>
<ul className="hero__badges">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg> No contract</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg> You keep your authority</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg> Never forced dispatch</li>
</ul>
</div>
<div className="marquee" aria-hidden="true">
<div className="marquee__track">
<div className="marquee__group">
<span>Dry Van</span>
<span>Reefer</span>
<span>Flatbed</span>
<span>Hotshot</span>
<span>Box Truck</span>
<span>Power Only</span>
<span>Dallas → Atlanta</span>
<span>Chicago → Columbus</span>
<span>Los Angeles → Phoenix</span>
<span>Miami → Charlotte</span>
<span>Denver → Salt Lake City</span>
<span>Newark → Boston</span>
<span>Houston → Memphis</span>
<span>Seattle → Portland</span>
<span>Kansas City → St. Louis</span>
</div>
<div className="marquee__group">
<span>Dry Van</span>
<span>Reefer</span>
<span>Flatbed</span>
<span>Hotshot</span>
<span>Box Truck</span>
<span>Power Only</span>
<span>Dallas → Atlanta</span>
<span>Chicago → Columbus</span>
<span>Los Angeles → Phoenix</span>
<span>Miami → Charlotte</span>
<span>Denver → Salt Lake City</span>
<span>Newark → Boston</span>
<span>Houston → Memphis</span>
<span>Seattle → Portland</span>
<span>Kansas City → St. Louis</span>
</div>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" id="quick-answer" aria-labelledby="qa-h">
<div className="container">
<div className="sec-head">
<p className="eyebrow">Dispatch, explained</p>
<h2 id="qa-h">What a dispatch service does for you</h2>
<p className="lead" style={{ "fontSize": "18px" }}>Every successful haul needs a team behind it. Meet yours.</p>
</div>
<div className="grid g2 qa">
<article className="card reveal">
<p className="qa-big" style={{ "fontSize": "20px", "fontWeight": "700", "letterSpacing": "0" }}>What we do</p>
<p>We find freight that fits your truck and lanes, negotiate the rate and handle the paperwork through invoicing. <strong>We work for the carrier, not the broker.</strong>
</p>
</article>
<article className="card reveal" style={{ "--i": "1" }}>
<p className="qa-big" style={{ "fontSize": "20px", "fontWeight": "700", "letterSpacing": "0" }}>Who it is for</p>
<p>Owner-operators, small fleets and new authorities who would rather be driving than working load boards and reading rate cons.</p>
</article>
<article className="card reveal" style={{ "--i": "2" }}>
<p className="qa-big" style={{ "fontSize": "20px", "fontWeight": "700", "letterSpacing": "0" }}>What it costs</p>
<p>A percentage of gross on the loads we book, set by equipment type. No setup fees. <Link to="/pricing#table" className="link-arrow">See pricing</Link>
</p>
</article>
<article className="card reveal" style={{ "--i": "3" }}>
<p className="qa-big" style={{ "fontSize": "20px", "fontWeight": "700", "letterSpacing": "0" }}>The terms</p>
<p>No long-term contract. You keep your authority and approve every load. You can leave any time.</p>
</article>
</div>
</div>
</section>
<section className="sec sec--angle s-dark" id="services" aria-labelledby="svc-h">
<div className="container">
<div className="sec-head">
<p className="eyebrow" style={{ "color": "var(--amber)" }}>What we do</p>
<h2 id="svc-h">Everything between <span className="u-red">you and the next load</span>
</h2>
</div>
<div className="grid g3">
<article className="card reveal">
<div className="ico">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-search" />
</svg>
</div>
<h3>Load search and booking</h3>
<p className="muted">We work load boards and direct broker contacts all day, looking for freight that fits your equipment, preferred lanes and home time.</p>
</article>
<article className="card reveal" style={{ "--i": "1" }}>
<div className="ico">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-trend" />
</svg>
</div>
<h3>Rate negotiation</h3>
<p className="muted">We counter low offers and negotiate toward what the lane is worth. Set a rate floor and we will not book below it.</p>
</article>
<article className="card reveal" style={{ "--i": "2" }}>
<div className="ico">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-shield" />
</svg>
</div>
<h3>Broker vetting</h3>
<p className="muted">We check authority, bond status, credit and payment history before you commit, to help keep slow-pay and double-brokering off your truck.</p>
</article>
<article className="card reveal">
<div className="ico">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-doc" />
</svg>
</div>
<h3>Paperwork and invoicing</h3>
<p className="muted">We review rate confirmations, send invoices once the POD is in and follow up on payment, so you spend less time at the laptop.</p>
</article>
<article className="card reveal" style={{ "--i": "1" }}>
<div className="ico">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-clock" />
</svg>
</div>
<h3>Detention and TONU follow-up</h3>
<p className="muted">We track your arrival and departure times and file detention and truck-ordered-not-used claims with the documentation behind them.</p>
</article>
<article className="card reveal" style={{ "--i": "2" }}>
<div className="ico">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-headset" />
</svg>
</div>
<h3>24/7 support</h3>
<p className="muted">Breakdown at 2 a.m. or running late for an appointment? A live dispatcher answers, any hour.</p>
</article>
</div>
<p style={{ "marginTop": "2rem" }}>
<Link to="/services" className="link-arrow">See all services <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</p>
</div>
</section>
<section className="sec sec--angle s-paper" aria-labelledby="path-h">
<div className="container">
<div className="sec-head">
<p className="eyebrow">Who we work with</p>
<h2 id="path-h">Built around <span className="u-red">how you run</span>
</h2>
</div>
<div className="grid g3">
<article className="card path reveal">
<span className="tag">Owner-operators</span>
<h3>One truck, your terms.</h3>
<p className="muted">Steady freight without hours on the phone.</p>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Choose your lanes and home time</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Set the rate floor we hold to</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Work with one dedicated dispatcher</li>
</ul>
<Link to="/how-it-works#owner-operator" className="link-arrow">Owner-operator setup <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</article>
<article className="card path reveal" style={{ "--i": "1" }}>
<span className="tag">Small fleets</span>
<h3>Dispatch for every truck, without a dispatch office.</h3>
<p className="muted">For fleets of two to twenty trucks.</p>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Preferences set truck by truck and driver by driver</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>One point of contact for the whole fleet</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Consolidated invoicing and reporting</li>
</ul>
<Link to="/how-it-works#small-fleet" className="link-arrow">Fleet setup <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</article>
<article className="card path reveal" style={{ "--i": "2" }}>
<span className="tag">New authorities</span>
<h3>Start with the right setup.</h3>
<p className="muted">Just got your MC? We help with broker packets and onboarding, and we tell you plainly what to expect from your first loads.</p>
<ul className="ticks">
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Setup checklist and guidance</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Broker onboarding help</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>Honest advice on new-MC limits</li>
</ul>
<Link to="/how-it-works#new-authority" className="link-arrow">New authority guide <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</article>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" id="how" aria-labelledby="how-h">
<div className="container">
<div className="sec-head">
<p className="eyebrow" style={{ "color": "var(--amber)" }}>How it works</p>
<h2 id="how-h">From first call to <span className="u-red">first load</span>
</h2>
</div>
<ol className="steps" style={{ "listStyle": "none" }}>
<li className="step reveal">
<span className="step__n" aria-hidden="true">1</span>
<h3>Tell us how you run</h3>
<p>A short call covers your equipment, lanes, rate floor and home time. You get a search built around what you actually want to haul.</p>
</li>
<li className="step reveal" style={{ "--i": "1" }}>
<span className="step__n" aria-hidden="true">2</span>
<h3>Send your carrier documents</h3>
<p>Send your authority, W-9 and insurance. We handle broker onboarding. You get set up once, not load by load.</p>
</li>
<li className="step reveal" style={{ "--i": "2" }}>
<span className="step__n" aria-hidden="true">3</span>
<h3>Review your options</h3>
<p>We send load options with the rate, miles and details. You say yes or no. Every load is your decision.</p>
</li>
<li className="step reveal" style={{ "--i": "3" }}>
<span className="step__n" aria-hidden="true">4</span>
<h3>Drive. We handle the back office.</h3>
<p>We send the paperwork, invoice and follow up on payment, then line up your next load. You get fewer hours on admin and follow-up.</p>
</li>
</ol>
<p style={{ "marginTop": "2.4rem" }}>
<Link to="/how-it-works" className="btn">See the full carrier setup guide <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</p>
</div>
</section>
<section className="sec sec--angle s-paper" id="pricing" aria-labelledby="price-h">
<div className="container">
<div className="sec-head">
<p className="eyebrow">Pricing</p>
<h2 id="price-h">One fee, <span className="u-red">based on what you haul</span>
</h2>
<p className="lead">You pay a percentage of gross on the loads we book. No setup fees. No contract.</p>
</div>
<div className="price-wrap reveal">
<table className="price" id="table">
<caption>Dispatch fee as a percentage of gross on loads we book.</caption>
<thead>
<tr>
<th scope="col">Equipment</th>
<th scope="col">Best for</th>
<th scope="col">Dispatch fee</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Dry van</th>
<td className="note">General freight and steady lanes</td>
<td className="pct">6%*</td>
</tr>
<tr>
<th scope="row">Reefer</th>
<td className="note">Temperature-controlled freight</td>
<td className="pct">7%*</td>
</tr>
<tr>
<th scope="row">Flatbed</th>
<td className="note">Steel, lumber, machinery and other open-deck freight</td>
<td className="pct">7%*</td>
</tr>
<tr>
<th scope="row">Hotshot</th>
<td className="note">Time-sensitive loads on smaller trailers</td>
<td className="pct">8%*</td>
</tr>
<tr>
<th scope="row">Box truck</th>
<td className="note">Local and regional delivery</td>
<td className="pct">8%*</td>
</tr>
<tr>
<th scope="row">Power only</th>
<td className="note">Drop-and-hook trailer pools</td>
<td className="pct">6%*</td>
</tr>
</tbody>
</table>
</div>
<p className="fine">*Sample percentages. Final rates to be confirmed by FiveWheels. <Link to="/pricing">Full pricing details</Link>
</p>
</div>
</section>
<section className="sec sec--angle s-dark" id="stories" aria-labelledby="vid-h">
<div className="container">
<div className="sec-head">
<p className="eyebrow" style={{ "color": "var(--amber)" }}>Driver stories</p>
<h2 id="vid-h">Hear it from <span className="u-red">the cab</span>
</h2>
<p className="lead">Short clips and longer conversations with carriers who dispatch with FiveWheels.</p>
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
<div className="reveal" style={{ "--i": "1" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_5", "Ep. 12, Rates, lanes and leverage")}>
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
<div className="reveal" style={{ "--i": "2" }}>
<button className="vcard" type="button" onClick={() => openVideo("https://www.youtube-nocookie.com/embed/PLACEHOLDER_VIDEO_ID_6", "Ep. 11, Running a small fleet")}>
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
</div>
<div className="pod-row" aria-label="Podcast">
<div className="embed-ph reveal">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-mic" />
</svg>
<div>
<h4>Spotify player goes here</h4>
<p>Paste your Spotify podcast embed in place of this block.</p>
</div>
</div>
<div className="embed-ph reveal" style={{ "--i": "1" }}>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-mic" />
</svg>
<div>
<h4>Apple Podcasts player goes here</h4>
<p>Paste your Apple Podcasts embed in place of this block.</p>
</div>
</div>
</div>
<p style={{ "marginTop": "2rem" }}>
<Link to="/driver-stories" className="link-arrow">All stories and episodes <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</p>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="why-h">
<div className="container">
<div className="sec-head">
<p className="eyebrow" style={{ "color": "var(--amber)" }}>Why FiveWheels</p>
<h2 id="why-h">Dispatch that <span className="u-red">answers to you</span>
</h2>
</div>
<div className="why">
<div className="why__item reveal">
<span className="why__n">01</span>
<div>
<h3>You approve every load</h3>
<p>
<b>We bring you the options. You make the final call.</b>
</p>
</div>
</div>
<div className="why__item reveal" style={{ "--i": "1" }}>
<span className="why__n">02</span>
<div>
<h3>You keep your authority</h3>
<p>Your MC, your insurance and your broker relationships stay yours.</p>
</div>
</div>
<div className="why__item reveal">
<span className="why__n">03</span>
<div>
<h3>One dispatcher who knows your truck</h3>
<p>A dedicated dispatcher learns your lanes, preferences and numbers.</p>
</div>
</div>
<div className="why__item reveal" style={{ "--i": "1" }}>
<span className="why__n">04</span>
<div>
<h3>Pricing you can read</h3>
<p>A percentage of gross, by equipment type. No setup fees and no surprise line items.</p>
</div>
</div>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" id="news" aria-labelledby="blog-h">
<div className="container">
<div className="newsbar reveal" role="region" aria-label="Live trucking news">
<div className="newsbar__label">
<i aria-hidden="true">
</i>Live news</div>
<div className="newsbar__view">
<div className="newsbar__track">
<div className="newsbar__group">
<a href="#" data-placeholder="news-1">[Live headline 1: trucking news feed goes here]</a>
<a href="#" data-placeholder="news-2">[Live headline 2: trucking news feed goes here]</a>
<a href="#" data-placeholder="news-3">[Live headline 3: trucking news feed goes here]</a>
<a href="#" data-placeholder="news-4">[Live headline 4: trucking news feed goes here]</a>
<a href="#" data-placeholder="news-5">[Live headline 5: trucking news feed goes here]</a>
<a href="#" data-placeholder="news-6">[Live headline 6: trucking news feed goes here]</a>
</div>
<div className="newsbar__group" aria-hidden="true">
<a tabIndex="-1" href="#" data-placeholder="news-1">[Live headline 1: trucking news feed goes here]</a>
<a tabIndex="-1" href="#" data-placeholder="news-2">[Live headline 2: trucking news feed goes here]</a>
<a tabIndex="-1" href="#" data-placeholder="news-3">[Live headline 3: trucking news feed goes here]</a>
<a tabIndex="-1" href="#" data-placeholder="news-4">[Live headline 4: trucking news feed goes here]</a>
<a tabIndex="-1" href="#" data-placeholder="news-5">[Live headline 5: trucking news feed goes here]</a>
<a tabIndex="-1" href="#" data-placeholder="news-6">[Live headline 6: trucking news feed goes here]</a>
</div>
</div>
</div>
</div>
<div className="sec-head">
<p className="eyebrow">From the blog</p>
<h2 id="blog-h">Road-tested <span className="u-red">know-how</span>
</h2>
</div>
<div className="blog-layout">
<article className="card post-card reveal" style={{ "--i": "0" }}>
<div className="post-card__img">
<span>Carrier tips</span>
</div>
<div className="post-card__body">
<time>Dec 4, 2026</time>
<h3>
<Link to="/blog-post-sample">How to read a rate confirmation before you sign it</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>The details that decide whether a load actually pays, checked line by line.</p>
</div>
</article>
<article className="card post-card reveal" style={{ "--i": "1" }}>
<div className="post-card__img">
<span>Paperwork</span>
</div>
<div className="post-card__body">
<time>Nov 20, 2026</time>
<h3>
<Link to="/blog#p2">Detention pay: what to log and when to ask</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>Timestamps win detention claims. Log these five things at every stop.</p>
</div>
</article>
<article className="card post-card reveal" style={{ "--i": "2" }}>
<div className="post-card__img">
<span>Rates</span>
</div>
<div className="post-card__body">
<time>Nov 6, 2026</time>
<h3>
<Link to="/blog#p3">Spot rates vs. contract freight for small carriers</Link>
</h3>
<p className="muted" style={{ "margin": "0", "fontSize": ".95rem" }}>When chasing the spot market pays off, and when it does not.</p>
</div>
</article>
<aside className="diesel reveal" style={{ "--i": "3" }} aria-label="Diesel price">
<h3>Diesel price</h3>
<p className="muted" style={{ "margin": "0" }}>U.S. national average, per gallon</p>
<div className="diesel__ph">
<span className="big" data-placeholder="diesel-price">$0.00</span>[Live diesel price goes here]<br />
<span data-placeholder="diesel-change">+0.00 vs last week</span> &middot; <span data-placeholder="diesel-date">Updated: date</span>
</div>
</aside>
</div>
<p style={{ "marginTop": "2rem" }}>
<Link to="/blog" className="link-arrow">All articles <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</p>
</div>
</section>
<section className="sec sec--angle s-dark" id="areas" aria-labelledby="area-h">
<div className="container">
<div className="sec-head">
<p className="eyebrow" style={{ "color": "var(--amber)" }}>Areas we serve</p>
<h2 id="area-h">Dispatching across <span className="u-red">the lower 48</span>
</h2>
</div>
<div className="grid g4">
<Link to="/areas-we-serve#northeast" className="card region reveal">
<h3>Northeast</h3>
<p>New England, New York, New Jersey and Pennsylvania.</p>
<span className="go">View lanes <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</span>
</Link>{" "}<Link to="/areas-we-serve#midwest" className="card region reveal" style={{ "--i": "1" }}>
<h3>Midwest</h3>
<p>The Great Lakes, the Plains and the I-80 and I-70 corridors.</p>
<span className="go">View lanes <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</span>
</Link>{" "}<Link to="/areas-we-serve#south" className="card region reveal" style={{ "--i": "2" }}>
<h3>South</h3>
<p>The Southeast, Gulf Coast, Texas and the I-10 and I-35 corridors.</p>
<span className="go">View lanes <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</span>
</Link>{" "}<Link to="/areas-we-serve#west" className="card region reveal" style={{ "--i": "3" }}>
<h3>West</h3>
<p>The West Coast, Mountain West and Southwest.</p>
<span className="go">View lanes <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</span>
</Link>
</div>
</div>
</section>
<section className="sec sec--angle s-paper" id="faq" aria-labelledby="faq-h">
<div className="container">
<div className="sec-head">
<p className="eyebrow">Questions</p>
<h2 id="faq-h">Straight answers</h2>
</div>
<div className="faq">
<details name="home-faq" open>
<summary>What does a truck dispatch service actually do?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>A dispatcher is your back office. We search load boards and broker contacts for freight that fits your truck and lanes, negotiate the rate, send you the details and handle the paperwork. We do not own trucks or haul freight. We work for the carrier.</p>
</div>
</details>
<details name="home-faq">
<summary>Who is FiveWheels for?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>Owner-operators, small fleets of roughly two to twenty trucks, and new authorities. If you run your own authority and would rather drive than work load boards, we are built for you.</p>
</div>
</details>
<details name="home-faq">
<summary>How much does dispatch cost?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>We charge a percentage of the gross on loads we book for you, and the percentage depends on your equipment type. There are no setup fees or hidden charges. See the <Link to="/pricing">pricing page</Link> for the current table.</p>
</div>
</details>
<details name="home-faq">
<summary>Do I have to sign a long-term contract?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>No. You sign a dispatch agreement that sets out the fee, but there is no long-term commitment and you can leave any time. </p>
</div>
</details>
<details name="home-faq">
<summary>Do I keep my own authority?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>Yes. You operate under your own MC and insurance, and your broker relationships stay yours.</p>
</div>
</details>
<details name="home-faq">
<summary>Will you force me to take loads?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>No. We send options and you decide. You approve every load before we book it, and saying no is part of the process.</p>
</div>
</details>
<details name="home-faq">
<summary>Can you work with brand-new authorities?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>Yes. New MC numbers face extra hurdles with brokers and insurers. We help with broker packets and onboarding, give guidance on insurance and factoring, and tell you honestly what to expect from early loads.</p>
</div>
</details>
</div>
<p style={{ "marginTop": "1.6rem" }}>
<Link to="/faq" className="link-arrow">More questions <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
</p>
</div>
</section>
<section className="sec sec--angle s-steel" id="start" aria-labelledby="cta-h">
<div className="container cta">
<div>
<p className="eyebrow" style={{ "color": "var(--amber)" }}>Ready to roll?</p>
<h2 id="cta-h">Let's get your <span className="accent">truck moving.</span>
</h2>
<p className="lead">Call now or send your details. A dispatcher will follow up, usually the same business day.</p>
<a className="phone-big" href="tel:+18005550100">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-phone" />
</svg> (800) 555-0100</a>
<ul className="ticks" style={{ "marginTop": "0" }}>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>No contract</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>No hidden fees</li>
<li>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-check" />
</svg>You keep your authority</li>
</ul>
</div>
<div>
<LeadForm variant="home" />
</div>
</div>
</section> 
    </Page>
  )
}
