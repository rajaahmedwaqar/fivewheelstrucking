import { CONTACT } from '../lib/contact.js'
import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'

export default function Faq() {
  return (
    <Page
      title="Truck Dispatch FAQ: Cost, Contracts, Authority | FiveWheels"
      description="Answers about truck dispatch: cost, contracts, authority, new MCs, paperwork, detention, TONU and coverage."
      crumbs={[['FAQ','/faq']]}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What does a truck dispatch service actually do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A dispatcher is your back office. We search load boards and broker contacts for freight that fits your truck and lanes, negotiate the rate, send you the details and handle the paperwork. We do not own trucks or haul freight. We work for the carrier."
              }
            },
            {
              "@type": "Question",
              "name": "What is the difference between a dispatch service and a freight broker?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A dispatch service works for the carrier: it finds and negotiates loads and handles paperwork on the carrier's behalf. A freight broker is an intermediary that arranges shipments between shippers and carriers. FiveWheels is a dispatch service. We are not a motor carrier or a freight broker, and we do not haul freight."
              }
            },
            {
              "@type": "Question",
              "name": "Who is FiveWheels for?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Owner-operators, small fleets of roughly two to twenty trucks, and new authorities. If you run your own authority and would rather drive than work load boards, we are built for you."
              }
            },
            {
              "@type": "Question",
              "name": "How much does dispatch cost?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We charge a percentage of the gross on loads we book for you, and the percentage depends on your equipment type. There are no setup fees or hidden charges. See the pricing page for the current table."
              }
            },
            {
              "@type": "Question",
              "name": "Do I have to sign a long-term contract?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. You sign a dispatch agreement that sets out the fee, but there is no long-term commitment and you can leave any time."
              }
            },
            {
              "@type": "Question",
              "name": "Do I keep my own authority?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. You operate under your own MC and insurance, and your broker relationships stay yours."
              }
            },
            {
              "@type": "Question",
              "name": "Will you force me to take loads?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. We send options and you decide. You approve every load before we book it, and saying no is part of the process."
              }
            },
            {
              "@type": "Question",
              "name": "Can you work with brand-new authorities?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. New MC numbers face extra hurdles with brokers and insurers. We help with broker packets and onboarding, give guidance on insurance and factoring, and tell you honestly what to expect from early loads."
              }
            },
            {
              "@type": "Question",
              "name": "What equipment types do you dispatch?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Dry van, reefer, flatbed, hotshot, box truck and power only. If you run something else, call and ask."
              }
            },
            {
              "@type": "Question",
              "name": "What paperwork do I need to get started?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Your MC authority letter (or application status), a W-9, your certificate of insurance, driver's license and truck and trailer information, and a signed dispatch agreement. If you factor, we also need your notice of assignment. Missing something? We will help you get it. The carrier setup guide has the full checklist."
              }
            },
            {
              "@type": "Question",
              "name": "How do I get paid?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The broker pays you, or your factoring company if you factor. We do not hold your money. We send your invoice as soon as the POD is in and follow up on slow payments."
              }
            },
            {
              "@type": "Question",
              "name": "Do you handle detention and TONU?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We track your arrival and departure times and file detention and TONU claims with supporting documentation. Payment depends on the terms in each rate confirmation, so we cannot promise every claim will be paid."
              }
            },
            {
              "@type": "Question",
              "name": "How do you vet brokers?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Before we book, we check the broker's authority and bond status, credit score and days-to-pay history, plus carrier reviews for red flags."
              }
            },
            {
              "@type": "Question",
              "name": "Is there someone to call when something goes wrong?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Our dispatch desk is open 24/7 for breakdowns, late appointments, reschedules and broker issues. You reach a live dispatcher, not a phone tree."
              }
            },
            {
              "@type": "Question",
              "name": "Which states do you cover?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We dispatch across the lower 48, organized into four regions: Northeast, Midwest, South and West. See the areas page for states and popular lanes, or call if you run a lane we did not list."
              }
            }
          ]
        }
      ]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>FAQ</span>
</nav>
<h1>Straight answers</h1>
<p className="lead">What carriers ask before they sign on.</p>
</div>
</section>
<section className="sec sec--angle s-paper">
<div className="container">
<h2 className="sr">Questions</h2>
<div className="faq">
<details name="faq-page" open>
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
<details name="faq-page">
<summary>What is the difference between a dispatch service and a freight broker?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>A dispatch service works for the carrier: it finds and negotiates loads and handles paperwork on the carrier's behalf. A freight broker is an intermediary that arranges shipments between shippers and carriers. FiveWheels is a dispatch service. We are not a motor carrier or a freight broker, and we do not haul freight. See our <Link to="/truck-dispatch-guide#dispatch-vs-broker">guide to truck dispatch</Link> for a side-by-side comparison.</p>
</div>
</details>
<details name="faq-page">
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
<details name="faq-page">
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
<details name="faq-page">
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
<details name="faq-page">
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
<details name="faq-page">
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
<details name="faq-page">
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
<details name="faq-page">
<summary>What equipment types do you dispatch?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>Dry van, reefer, flatbed, hotshot, box truck and power only. If you run something else, call and ask.</p>
</div>
</details>
<details name="faq-page">
<summary>What paperwork do I need to get started?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>Your MC authority letter (or application status), a W-9, your certificate of insurance, driver's license and truck and trailer information, and a signed dispatch agreement. If you factor, we also need your notice of assignment. Missing something? We will help you get it. The <Link to="/how-it-works">carrier setup guide</Link> has the full checklist.</p>
</div>
</details>
<details name="faq-page">
<summary>How do I get paid?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>The broker pays you, or your factoring company if you factor. We do not hold your money. We send your invoice as soon as the POD is in and follow up on slow payments. </p>
</div>
</details>
<details name="faq-page">
<summary>Do you handle detention and TONU?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>Yes. We track your arrival and departure times and file detention and TONU claims with supporting documentation. Payment depends on the terms in each rate confirmation, so we cannot promise every claim will be paid.</p>
</div>
</details>
<details name="faq-page">
<summary>How do you vet brokers?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>Before we book, we check the broker's authority and bond status, credit score and days-to-pay history, plus carrier reviews for red flags.</p>
</div>
</details>
<details name="faq-page">
<summary>Is there someone to call when something goes wrong?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>Yes. Our dispatch desk is open 24/7 for breakdowns, late appointments, reschedules and broker issues. You reach a live dispatcher, not a phone tree. </p>
</div>
</details>
<details name="faq-page">
<summary>Which states do you cover?<span className="plus">
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-plus" />
</svg>
</span>
</summary>
<div className="ans">
<p>We dispatch across the lower 48, organized into four regions: Northeast, Midwest, South and West. See the <Link to="/areas-we-serve">areas page</Link> for states and popular lanes, or call if you run a lane we did not list. </p>
</div>
</details>
</div>
</div>
</section>
<section className="sec sec--angle s-steel" aria-labelledby="band-h">
<div className="container cta" style={{ "alignItems": "center" }}>
<div>
<h2 id="band-h">Still have questions?</h2>
<p className="lead">Call a dispatcher or send your details. No contract, no setup fees.</p>
</div>
<div className="btn-row">
<Link to="/contact#start" className="btn">Request Your Free Load List <svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-arrow" />
</svg>
</Link>
<a className="btn btn--outline" href={CONTACT.phoneHref}>
<svg className="icon " aria-hidden="true" focusable="false">
<use href="#i-phone" />
</svg> Call {CONTACT.phoneDisplay}</a>
</div>
</div>
</section> 
    </Page>
  )
}
