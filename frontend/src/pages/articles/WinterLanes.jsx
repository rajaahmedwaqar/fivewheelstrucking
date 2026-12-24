import { Link } from 'react-router-dom'
import ArticleLayout, { Checklist, Source } from '../../components/ArticleLayout.jsx'
import { article } from '../../data/articles.js'

const A = article('/blog/winter-lanes-planning-loads')

export default function WinterLanes() {
  return (
    <ArticleLayout
      article={A}
      lead="Snow and ice slow everyone down, and a load that looked fine on Monday can become a problem by Wednesday. The carriers who do well in winter plan for delay before they book, and price the risk into the rate."
      toc={[
        ['buffer', 'Plan trip time and a buffer'],
        ['price', 'Price the extra risk'],
        ['chains', 'Chain laws and road restrictions'],
        ['appointment', 'When a delivery appointment is at risk'],
        ['checklist', 'A short pre-trip checklist'],
        ['today', 'What to do today'],
      ]}
      cta="Want a dispatcher to help plan your winter loads?"
    >
      <h2 id="buffer">Plan trip time and a buffer</h2>
      <p>Build your plan from real conditions, not from the usual drive time.</p>
      <ul>
        <li>Check the forecast for the whole route, not only the origin and the destination. Mountain passes and open plains often behave differently from the cities at either end.</li>
        <li>Add a buffer to your normal trip time. How much depends on the lane and the forecast. Your own winter history on that lane is your best guide.</li>
        <li>Keep your hours of service in view. Slow roads use your clock without adding miles. The adverse driving conditions exception adds up to two hours of driving time and up to two hours to your 14-hour window, but only for conditions that were not known when the trip was dispatched. A storm already in the forecast may not qualify, so do not plan around it.</li>
        <li>Plan where you will stop for the night, and where you will not be able to. Find parking before you need it.</li>
        <li>Leave room in your schedule for the next load, since a late delivery can ripple into your pickup.</li>
      </ul>

      <h2 id="price">Price the extra risk</h2>
      <p>A winter load costs more to run, so the rate has to cover that. Think about:</p>
      <ul>
        <li>slower miles and extra fuel, including idling time;</li>
        <li>chains, de-icer and other gear, and the time to use them;</li>
        <li>a higher chance of detention, layover or a cancelled load;</li>
        <li>the empty miles if you get stranded in a weak area afterward.</li>
      </ul>
      <p>If the rate on the table is the same as a dry-weather rate, ask for more, or ask for written layover and TONU terms. Do not accept a vague promise that things will be worked out. The <Link to="/blog/how-to-read-a-rate-confirmation">rate confirmation guide</Link> shows where to find these terms.</p>

      <h2 id="chains">Chain laws and road restrictions</h2>
      <p>Chain requirements, closures and weight or speed restrictions vary by state, by road and by day. They change quickly, and we do not list them here. Check the current state source before every winter trip, such as the state transportation department’s road conditions line or website, and look again before you start the final leg. Rules you read last week may no longer apply.</p>

      <h2 id="appointment">When a delivery appointment is at risk</h2>
      <ol>
        <li><strong>Tell the broker early.</strong> Call as soon as you know you will be late, not when you are already late. Follow up in writing.</li>
        <li><strong>Ask for a new appointment window.</strong> The receiver may have room, and a rescheduled slot is better than a refused load.</li>
        <li><strong>Do not push through unsafe conditions to make a time.</strong> A late delivery can be fixed. A crash cannot. Use your own judgment on what is safe.</li>
        <li><strong>Log what happened.</strong> Record the weather, closures and times, with photos if you can. This supports a detention, layover or late-fee dispute. See our <Link to="/blog/detention-pay-what-to-log">detention pay article</Link> for what to log.</li>
        <li><strong>Confirm the plan in writing.</strong> If the broker agrees to a new time or to extra pay, get it in an email or the portal.</li>
      </ol>

      <h2 id="checklist">A short pre-trip checklist</h2>
      <Checklist items={[
        'Forecast checked along the whole route, with a plan for the worst stretch.',
        'Current state road and chain information checked.',
        'Buffer added to the trip time, and the next pickup still realistic.',
        'Rate covers slower miles, fuel and the added risk, with layover and TONU terms in writing.',
        'Fuel tank, defrost, wipers, lights, tires and brakes checked.',
        'Chains, gloves, flashlight, warm clothes, food and water on board.',
        'Overnight parking identified.',
        'Broker and receiver contacts saved in your phone.',
      ]} />

      <h2 id="today">What to do today</h2>
      <p>Before the next cold snap, put the checklist on your phone. Then look at your winter lanes and write down the lowest rate you will take on each one.</p>
      <p><em>This article is general information, not legal advice. Road and weather rules change, so confirm them with the state and your own judgment before you drive.</em></p>
      <Source href="https://www.fmcsa.dot.gov/regulations/hours-service/how-may-driver-utilize-adverse-driving-conditions-exception-or-emergency">FMCSA, adverse driving conditions exception</Source>
    </ArticleLayout>
  )
}
