import Page from '../components/Page.jsx'
import { articleNode } from '../seo/schema.js'
import { Link } from 'react-router-dom'
import { CONTACT } from '../lib/contact.js'

const TITLE = 'What Is Truck Dispatch? A Guide for Owner-Operators'
const DESCRIPTION = 'What a truck dispatch service does, how dispatching works step by step, how it differs from a freight broker, and what to check before choosing one.'

// Answer-first guide: each section opens with a short direct answer, then the detail. Everything about FiveWheels
// matches the rest of the site; general industry points are plain explanations, with no statistics or outside claims.
export default function TruckDispatchGuide() {
  return (
    <Page
      title="What Is Truck Dispatch? Guide for Owner-Operators | FiveWheels"
      description={DESCRIPTION}
      crumbs={[['Truck dispatch guide', '/truck-dispatch-guide']]}
      ogType="article"
      jsonLd={[articleNode({ path: '/truck-dispatch-guide', headline: TITLE, description: DESCRIPTION, datePublished: '2026-12-13' })]}
    >
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Truck dispatch guide</span>
          </nav>
          <h1 style={{ maxWidth: '20ch' }}>What is truck dispatch? A guide for owner-operators</h1>
          <div className="post-meta">
            <span>Guide</span>
            <time dateTime="2026-12-13">Updated Dec 13, 2026</time>
            <span>7 min read</span>
            <span>By the FiveWheels dispatch team</span>
          </div>
        </div>
      </section>

      <section className="sec sec--angle s-paper">
        <div className="container">
          <article className="prose">
            <p className="lead">A truck dispatch service works for the carrier. It searches for freight that fits the truck and lanes, negotiates the rate with brokers and handles the paperwork, so the driver can spend time driving. This guide explains how that works, how it differs from a freight broker, and what to check before you choose one.</p>
            <nav className="toc" aria-label="In this guide">
              <strong>In this guide</strong>
              <ol>
                <li><a href="#what-it-does">What a truck dispatch service does</a></li>
                <li><a href="#how-it-works">How truck dispatching works</a></li>
                <li><a href="#dispatch-vs-broker">Dispatch service vs. freight broker</a></li>
                <li><a href="#better-loads">How owner-operators find better-paying loads</a></li>
                <li><a href="#negotiation">How load negotiation works</a></li>
                <li><a href="#choosing">What to look for in a dispatch service</a></li>
                <li><a href="#information">What a dispatcher needs from you</a></li>
                <li><a href="#mistakes">Common dispatching mistakes</a></li>
                <li><a href="#fivewheels">How FiveWheels approaches dispatch</a></li>
              </ol>
            </nav>

            <h2 id="what-it-does">What does a truck dispatch service do?</h2>
            <p>A truck dispatch service is the back office for a truck. It finds loads that suit the driver's equipment and lanes, negotiates the price, books the loads the driver approves and looks after the paperwork. It does not own trucks and it does not haul freight. A dispatcher typically handles:</p>
            <ul>
              <li>Searching load boards and direct broker contacts for freight that fits the truck, lanes and home time.</li>
              <li>Checking brokers before booking: authority, credit and payment history.</li>
              <li>Negotiating the rate and the extras, such as detention, layover and lumper fees.</li>
              <li>Sending the carrier the load options and booking the ones the carrier approves.</li>
              <li>Reviewing rate confirmations, then handling paperwork and invoicing after delivery.</li>
              <li>Following up on slow payment, detention and truck-ordered-not-used (TONU) claims.</li>
              <li>Being reachable when something goes wrong on the road.</li>
            </ul>
            <p>The carrier keeps its own authority, insurance and the final say on every load.</p>

            <h2 id="how-it-works">How does truck dispatching work?</h2>
            <p>Most dispatch relationships follow the same six steps. See <Link to="/how-it-works">how carrier setup works at FiveWheels</Link> for the specifics.</p>
            <ol>
              <li><strong>Share your setup.</strong> You tell the dispatcher about your equipment, lanes, home time and minimum rate, and send your authority details, W-9 and insurance.</li>
              <li><strong>The dispatcher searches.</strong> They look for freight that fits and shortlist the best options.</li>
              <li><strong>You approve.</strong> You see the options and say yes or no. A good dispatcher never books a load you have not approved.</li>
              <li><strong>The dispatcher negotiates and books.</strong> They agree the rate and terms with the broker and book the load for you.</li>
              <li><strong>You haul the load.</strong> The dispatcher stays reachable for problems at the dock or on the road.</li>
              <li><strong>Paperwork and follow-up.</strong> Invoices go out once proof of delivery is in, and the dispatcher chases payment, detention and other claims.</li>
            </ol>

            <h2 id="dispatch-vs-broker">What is the difference between a dispatch service and a freight broker?</h2>
            <p>A dispatch service works for the carrier. A freight broker is an intermediary that arranges shipments between shippers and carriers. They often get confused because both talk to brokers and carriers all day, but they sit on opposite sides of the deal.</p>
            <div className="price-wrap">
              <table className="price">
                <thead>
                  <tr><th scope="col">&nbsp;</th><th scope="col">Dispatch service</th><th scope="col">Freight broker</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Works for</th><td className="note">The carrier (the truck owner)</td><td className="note">Arranges the move between shipper and carrier</td></tr>
                  <tr><th scope="row">Main job</th><td className="note">Finds and negotiates loads for the carrier, and handles its paperwork</td><td className="note">Finds a carrier to move a shipper's freight</td></tr>
                  <tr><th scope="row">How it is paid</th><td className="note">A fee from the carrier, often a percentage of the load's gross</td><td className="note">The difference between what the shipper pays and what the carrier is paid</td></tr>
                  <tr><th scope="row">Hauls freight</th><td className="note">No</td><td className="note">No</td></tr>
                  <tr><th scope="row">Whose authority is used</th><td className="note">The carrier operates under its own authority</td><td className="note">Brokers hold their own broker authority</td></tr>
                </tbody>
              </table>
            </div>
            <p>FiveWheels is a dispatch service. We are not a motor carrier or a freight broker, and we do not haul freight.</p>

            <h2 id="better-loads">How can owner-operators find better-paying loads?</h2>
            <p>Better-paying loads come from knowing your numbers, looking at the whole trip and checking who you are working with. No dispatcher can promise a specific rate, because rates depend on the lane, the season, the equipment and the market that week. These habits help:</p>
            <ul>
              <li><strong>Know your rate floor.</strong> Work out the lowest rate that covers your costs and pays you properly, and do not book below it.</li>
              <li><strong>Judge the whole trip, not just the loaded rate.</strong> Count empty miles to the pickup, the time at the dock and how easy it is to find freight out of the destination.</li>
              <li><strong>Compare spot freight and contract freight.</strong> Spot loads can pay more on a good week; steadier freight can be easier to plan around.</li>
              <li><strong>Check the broker.</strong> Confirm their authority, look at their credit and ask how quickly they pay.</li>
              <li><strong>Read the rate confirmation.</strong> Our guide on <Link to="/blog/how-to-read-a-rate-confirmation">reading a rate confirmation</Link> covers what to check.</li>
              <li><strong>Keep records.</strong> Timestamps and documents are what win detention and layover claims.</li>
            </ul>

            <h2 id="negotiation">How does load negotiation work?</h2>
            <p>Load negotiation is a conversation between the carrier's side and the broker about price and terms before the load is booked. The broker usually opens with a rate. The dispatcher counters using what they know about the lane and the carrier's rate floor, and the two settle on a number. The points that matter are:</p>
            <ul>
              <li>The line-haul rate, and whether it is flat or per mile (and which mileage is used).</li>
              <li>Detention, layover and TONU terms, including how many free hours there are at each stop.</li>
              <li>Lumper and stop-off charges, and who approves them.</li>
              <li>Payment terms: days to pay and which documents are required.</li>
            </ul>
            <p>Anything agreed by phone should appear in writing on the rate confirmation before the carrier signs.</p>

            <h2 id="choosing">What should owner-operators look for in a dispatch service?</h2>
            <p>Look for a clear fee, clear terms and a dispatcher who works for you. Questions worth asking any service:</p>
            <ul>
              <li>How is the fee calculated, and what does it cover? Are there setup or hidden fees?</li>
              <li>Is there a long-term contract, and how do I leave if it is not working?</li>
              <li>Do I approve every load before it is booked, or can the dispatcher book without me?</li>
              <li>Do I keep my own authority, insurance and broker relationships?</li>
              <li>Who handles invoicing, paperwork and payment follow-up?</li>
              <li>How are brokers checked before a load is booked?</li>
              <li>How do I reach a dispatcher when something goes wrong, including outside office hours?</li>
              <li>Can I speak to current clients? Verify claims rather than taking them on trust.</li>
            </ul>

            <h2 id="information">What information does a truck dispatcher need from a carrier?</h2>
            <p>A dispatcher needs enough information to find the right freight and to set you up with brokers. Expect to provide:</p>
            <ul>
              <li>Your MC and DOT numbers, if you run your own authority (new authorities should say so).</li>
              <li>Your certificate of insurance.</li>
              <li>A completed W-9.</li>
              <li>Your equipment type and what it can carry.</li>
              <li>Your preferred lanes, and any areas you want to avoid.</li>
              <li>Your home time needs.</li>
              <li>Your minimum rate, the rate floor.</li>
              <li>The number of trucks and drivers, if you run a small fleet.</li>
              <li>Your factoring company's details, if you use one.</li>
            </ul>

            <h2 id="mistakes">What are the most common dispatching mistakes?</h2>
            <ul>
              <li>Judging a load by the rate alone and ignoring the empty miles to get there.</li>
              <li>Booking with a broker without checking authority, credit or payment history.</li>
              <li>Signing a rate confirmation without reading it.</li>
              <li>Accepting verbal changes that never make it into writing.</li>
              <li>Not logging arrival and departure times, which makes detention hard to claim.</li>
              <li>Taking a load below your rate floor because the truck is sitting empty.</li>
              <li>Overlooking payment terms until the invoice is already late.</li>
            </ul>

            <h2 id="fivewheels">How FiveWheels approaches dispatch</h2>
            <p>FiveWheels is a truck dispatch service for owner-operators and small fleets. We find the loads, negotiate the rates and handle the paperwork. You keep your authority and approve every load. We charge a percentage of the gross on the loads we book, set by equipment type, with no setup fees and no long-term contract.</p>
            <p>To go further: see our <Link to="/services">dispatch services</Link>, the current <Link to="/pricing">pricing</Link>, <Link to="/how-it-works">how setup works</Link>, or the <Link to="/faq">frequently asked questions</Link>.</p>
            <p><em>This guide is general information, not legal or financial advice. It does not cite outside statistics. Rates and terms vary by load, lane and market.</em></p>
          </article>
        </div>
      </section>

      <section className="sec sec--angle s-steel" aria-labelledby="guide-band-h">
        <div className="container cta" style={{ alignItems: 'center' }}>
          <div>
            <h2 id="guide-band-h">Ready to spend less time on load boards?</h2>
            <p className="lead">Call a dispatcher or send your details. No contract, no setup fees.</p>
          </div>
          <div className="btn-row">
            <Link to="/contact#start" className="btn">Request Your Free Load List <svg className="icon " aria-hidden="true" focusable="false"><use href="#i-arrow" /></svg></Link>
            <a className="btn btn--outline" href={CONTACT.phoneHref}><svg className="icon " aria-hidden="true" focusable="false"><use href="#i-phone" /></svg> Call {CONTACT.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </Page>
  )
}
