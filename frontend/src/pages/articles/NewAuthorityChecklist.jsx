import { Link } from 'react-router-dom'
import ArticleLayout, { Checklist, Source } from '../../components/ArticleLayout.jsx'
import { article } from '../../data/articles.js'

const A = article('/blog/new-authority-checklist')

export default function NewAuthorityChecklist() {
  return (
    <ArticleLayout
      article={A}
      lead="Getting your authority is the start, not the finish. The first 30 days are about being ready when a broker asks for your paperwork, so a load does not slip away because a document is missing. Work through the weeks below in order."
      toc={[
        ['documents', 'The documents brokers ask for'],
        ['week-1', 'Week 1: get set up'],
        ['week-2', 'Week 2: connect to freight'],
        ['week-3', 'Week 3: book and run your first loads'],
        ['week-4', 'Week 4: review and tighten up'],
        ['insurance', 'Insurance and factoring'],
        ['expectations', 'Honest expectations about early loads'],
        ['today', 'What to do today'],
      ]}
      cta="New authority and unsure what to do first?"
    >
      <h2 id="documents">The documents brokers ask for</h2>
      <p>Brokers set up a carrier before they book a load. Have these ready as clear PDFs or photos in one folder on your phone:</p>
      <ul>
        <li><strong>MC authority and USDOT number</strong>, with your authority active and in good standing.</li>
        <li><strong>W-9</strong> with your legal name, address and tax ID.</li>
        <li><strong>Certificate of insurance</strong> that names the broker as certificate holder when they ask. Ask each broker which limits they require, since they differ.</li>
        <li><strong>Notice of assignment</strong>, if you factor. It tells the broker to pay your factoring company.</li>
        <li><strong>Voided check or bank details</strong> for direct payment, sent only through the broker’s own onboarding portal or a verified contact.</li>
        <li><strong>Carrier packet or onboarding form</strong>, which each broker supplies and you fill in.</li>
      </ul>
      <p>If an email asks you to send bank details to an address you have not used before, phone the broker on a number you already trust first. Confirm who is asking.</p>

      <h2 id="week-1">Week 1: get set up</h2>
      <Checklist items={[
        'Confirm your operating authority, your BOC-3 process agent filing and your insurance filing all show as active on the FMCSA site. Also check which other registrations apply to you, such as UCR and IFTA fuel tax.',
        'Put every document above in one folder, with a scan or photo you can send in minutes.',
        'Set up a business email address and a phone number you answer.',
        <>Decide whether you will factor, and compare offers (see <a href="#insurance">insurance and factoring</a> below).</>,
        <>Read our <Link to="/how-it-works#doc-h">What to have ready</Link> section so nothing is missing.</>,
      ]} />

      <h2 id="week-2">Week 2: connect to freight</h2>
      <Checklist items={[
        'Create accounts on the load boards you plan to use, and complete your carrier profile.',
        'Fill in broker carrier packets for the few brokers you want to work with. Start with a short list, not every name you see.',
        <>Check each broker before you book: authority, bond status, and how they pay. Our article on <Link to="/blog/five-signs-a-broker-is-a-bad-bet">signs a broker is a bad bet</Link> covers this.</>,
        'Set your minimum rate per mile and your lanes, so you can say no quickly.',
      ]} />

      <h2 id="week-3">Week 3: book and run your first loads</h2>
      <Checklist items={[
        <>Read the rate confirmation on every load, line by line. See <Link to="/blog/how-to-read-a-rate-confirmation">how to read a rate confirmation</Link>.</>,
        <>Keep a <Link to="/blog/detention-pay-what-to-log">stop log</Link> (arrival, check-in, departure) from your first load.</>,
        'Send your proof of delivery the same day.',
        'Note days-to-pay for each broker and whether they paid on time.',
      ]} />

      <h2 id="week-4">Week 4: review and tighten up</h2>
      <Checklist items={[
        'Compare your real rate per mile, deadhead and fuel against your costs.',
        'Follow up on any unpaid invoice that is past its terms.',
        'Drop brokers who paid late or changed terms, and keep the ones that worked.',
        'Look at your insurance renewal date and total cost, and plan for it.',
      ]} />

      <h2 id="insurance">Insurance and factoring</h2>
      <p>FMCSA will not grant operating authority until your insurance is on file. The federal minimum liability for a for-hire carrier of general freight in trucks over 10,000 lb is $750,000. Many brokers ask for more, and most also want cargo coverage, so ask each broker what it needs on your certificate. A licensed insurance agent can set the right limits for what you haul.</p>
      <p>Factoring turns invoices into cash sooner, for a fee. Read the fee schedule, the contract length and any minimums before you sign, and make sure the broker will pay your factor. Compare at least two offers.</p>

      <h2 id="expectations">Honest expectations about early loads</h2>
      <p>The first weeks can be slow. Some brokers prefer carriers with a track record, and some set limits for new authorities, so expect to hear a few more no’s than yes’s. Early loads may pay less than you hoped while you build history. That is normal. Keep your paperwork tidy, deliver on time, and ask for repeat loads from brokers who treat you fairly. References from them make the next onboarding easier.</p>

      <h2 id="today">What to do today</h2>
      <p>Gather your documents into one folder and check that your authority and insurance show as active. That single step removes the most common reason a new carrier loses a first load.</p>
      <p>See our <Link to="/pricing">Pricing page</Link> for how we charge.</p>
      <p><em>This article is general information, not legal, tax or insurance advice. Requirements change, so confirm current rules with FMCSA and your insurance agent.</em></p>
      <Source href="https://www.fmcsa.dot.gov/registration/insurance-filing-requirements-0">FMCSA, insurance filing requirements</Source>
    </ArticleLayout>
  )
}
