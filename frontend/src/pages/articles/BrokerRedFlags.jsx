import { Link } from 'react-router-dom'
import ArticleLayout, { Checklist, Source } from '../../components/ArticleLayout.jsx'
import { article } from '../../data/articles.js'

const A = article('/blog/five-signs-a-broker-is-a-bad-bet')

export default function BrokerRedFlags() {
  return (
    <ArticleLayout
      article={A}
      lead="A bad broker costs you more than one load. It can cost you weeks of waiting for payment and a truck sitting idle. These are five red flags to watch for, and how to check each one before you say yes."
      toc={[
        ['slow-pay', 'Slow pay and a poor payment history'],
        ['vague', 'Vague or changing rate confirmations'],
        ['pressure', 'Pressure to book before you can check details'],
        ['authority', 'Authority or bond problems'],
        ['writing', 'Refusing to put terms in writing'],
        ['checklist', 'A quick checklist before you book'],
        ['next', 'What to do next'],
      ]}
      cta="Want a second opinion on a broker?"
    >
      <h2 id="slow-pay">1. Slow pay and a poor payment history</h2>
      <p>The broker pays late, pays in parts, or finds reasons to hold back money after delivery.</p>
      <p><strong>How to check:</strong> Ask other carriers you trust how this broker pays. Look at the days-to-pay on the rate confirmation and compare it with what the broker told you by phone. Search carrier reviews, and treat a single complaint with caution and a pattern with respect. If you factor, ask your factoring company whether they will fund loads for this broker, since many check broker credit.</p>

      <h2 id="vague">2. Vague or changing rate confirmations</h2>
      <p>The rate con leaves out detention, lumper rules or payment terms, or it arrives different from what you agreed by phone.</p>
      <p><strong>How to check:</strong> Compare the rate con to your notes from the call, line by line. Ask for corrections in writing before you sign. Our guide to <Link to="/blog/how-to-read-a-rate-confirmation">reading a rate confirmation</Link> lists the lines that matter. A broker who will not fix a mismatch is telling you something.</p>

      <h2 id="pressure">3. Pressure to book before you can check details</h2>
      <p>“Take it now or it is gone” is a sales tactic. A good load is still good after you spend ten minutes on it.</p>
      <p><strong>How to check:</strong> Say you will call back in a few minutes, then do your checks. A fair broker will understand. If the pressure rises when you ask for time, walk away.</p>

      <h2 id="authority">4. Authority or bond problems</h2>
      <p>A freight broker must have active operating authority and $75,000 of financial security on file with FMCSA, either a surety bond (form BMC-84) or a trust fund (BMC-85). Since January 16, 2026, FMCSA can suspend a broker’s authority if that security falls below $75,000 and is not replenished. The $75,000 stands behind all claims against that broker. It is a backstop, not a promise that you will be paid in full.</p>
      <p><strong>How to check:</strong> Look up the broker’s MC number on FMCSA’s Licensing and Insurance (L&amp;I) search. Check that the authority is active, that the legal name matches the name on the rate con, and that bond or trust fund filings are current. Be careful when a caller’s company name, phone number and email domain do not match each other.</p>

      <h2 id="writing">5. Refusing to put terms in writing</h2>
      <p>The rate, the stops, the detention terms and the payment date should all be on a document you can keep.</p>
      <p><strong>How to check:</strong> Ask for the rate confirmation by email before you move the truck. If the broker will not send terms in writing, or says changes will be sorted out after delivery, do not haul. Anything promised only by phone is hard to prove later.</p>

      <h2 id="checklist">A quick checklist before you book</h2>
      <Checklist items={[
        'Authority and bond or trust fund show as active on FMCSA.',
        'The name on the rate con matches the name on the authority.',
        'Days-to-pay and required documents are written on the rate con.',
        'Detention, layover and TONU terms are written down.',
        'I checked how other carriers say this broker pays.',
        'I had time to check, and nobody rushed me.',
      ]} />
      <p>Two or more problems at once is a strong reason to pass. One problem that the broker fixes quickly may be fine. These signs describe patterns to watch for. They are not claims about any one company.</p>

      <h2 id="next">What to do next</h2>
      <p>Before your next booking, run the authority check above on any broker you have not hauled for. Keep a simple list of brokers you trust and how long each takes to pay. If a broker has burned you, record the date, the load number and what happened.</p>
      <p>Read about our <Link to="/services#vetting">broker vetting service</Link>, or talk to a dispatcher below.</p>
      <p><em>This article is general information, not legal advice. It does not describe or accuse any specific broker.</em></p>
      <Source href="https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-387/subpart-C/section-387.307">49 CFR 387.307, property broker surety bond or trust fund</Source>
    </ArticleLayout>
  )
}
