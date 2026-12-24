import { Link } from 'react-router-dom'
import ArticleLayout from '../../components/ArticleLayout.jsx'
import CopyBlock from '../../components/CopyBlock.jsx'
import { article } from '../../data/articles.js'

const A = article('/blog/detention-pay-what-to-log')

const LOG = `Load #: ______   Broker: ______   Date: ______
Stop (pickup / delivery): ______   Address: ______
Appointment time: ______
Arrived: ______   Checked in: ______
Dock assigned: ______   Departed: ______
Confirmed by (name / role): ______
Notes (delays, reasons given): ______`

const CLAIM = `Subject: Detention claim, Load #12345

Hi [name],

I am submitting detention for load #12345 at [shipper/receiver], [city, state].

Appointment: 8:00. Arrived: 7:15. Checked in: 7:20.
Dock assigned: 10:40. Departed: 11:30.
Free time on the rate confirmation: [x] hours at [rate] per hour.
Detention claimed: [hours] hours.

My log and photos are attached. Please confirm receipt and the payment date.

Thanks,
[Your name, MC number]`

export default function DetentionPay() {
  return (
    <ArticleLayout
      article={A}
      lead="Detention claims are won with timestamps, not memory. If you can show when you arrived, when you checked in and when you left, most brokers have little to argue with. Here is what to record at every stop and how to ask for the money."
      toc={[
        ['log', 'Log these five things at every stop'],
        ['different', 'Detention, layover and TONU are different'],
        ['free-time', 'When free time starts'],
        ['send', 'Who to send the claim to'],
        ['template', 'A log you can copy'],
        ['message', 'A sample claim message'],
        ['pushback', 'When the broker says “the shipper did not report it”'],
        ['today', 'What to do today'],
      ]}
      cta="Want a dispatcher to review your next rate con?"
    >
      <h2 id="log">Log these five things at every stop</h2>
      <ol>
        <li><strong>Arrival time.</strong> When you reached the gate or the lot, not when you parked at the dock.</li>
        <li><strong>Check-in time.</strong> When you gave your paperwork to the shipper or receiver.</li>
        <li><strong>Door or dock assignment time.</strong> When they told you where to go.</li>
        <li><strong>Departure time.</strong> When you left the property with your paperwork.</li>
        <li><strong>Who confirmed each time.</strong> A name, a role, or a screenshot of the check-in message.</li>
      </ol>
      <p>Take a photo of the gate sign or the check-in sheet when you can. Your phone saves the time, and that is useful backup if anyone disputes your log.</p>

      <h2 id="different">Detention, layover and TONU are different</h2>
      <ul>
        <li><strong>Detention</strong> is pay for waiting at a stop past the free time on your rate confirmation.</li>
        <li><strong>Layover</strong> is pay when you are held overnight or past a delivery window and cannot move the truck.</li>
        <li><strong>TONU</strong> (truck ordered, not used) is pay when a load is cancelled after you were dispatched.</li>
      </ul>
      <p>Each one is paid only if it is written on your rate confirmation or agreed in writing. If the terms are missing, ask before you sign. Our article on <Link to="/blog/how-to-read-a-rate-confirmation">reading a rate confirmation</Link> shows where to look.</p>

      <h2 id="free-time">When free time starts</h2>
      <p>Free time is the number of hours the broker allows before detention begins. The rate confirmation sets it, so check it before you load. Many rate cons give about two hours, but yours may differ. Ask which clock starts it: your arrival, your appointment time or your check-in. If an appointment is at 8:00 and you arrive at 7:15, the answer changes your bill.</p>

      <h2 id="send">Who to send the claim to</h2>
      <p>Send it to the broker, not the shipper. The broker is the one who owes you. Use the dispatcher or carrier-support contact on the rate confirmation, and send it the same day, while the stop is fresh. Late claims are easier to refuse. Attach your log and any photos, along with your rate con.</p>

      <h2 id="template">A log you can copy</h2>
      <CopyBlock label="Stop log" text={LOG} />

      <h2 id="message">A sample claim message</h2>
      <CopyBlock label="Detention claim message" text={CLAIM} />

      <h2 id="pushback">When the broker says “the shipper did not report it”</h2>
      <p>This is common. Your reply is that your agreement is with the broker, and your timestamps show the wait. Send the log, the photos and the name of the person who confirmed your times. Ask the broker to contact the shipper for confirmation. Keep the tone calm and put every exchange in writing, by email or the broker’s portal. A phone call alone leaves you with nothing to point to later.</p>
      <p>If a claim keeps being denied, note the broker and the reason. Patterns like that are useful when you decide whether to haul for them again. Our <Link to="/services#vetting">broker vetting service</Link> can help you check one before you book.</p>

      <h2 id="today">What to do today</h2>
      <p>Save the log above in your phone notes. Before your next pickup, check the free time and detention rate on the rate confirmation. If either is missing, ask for it in writing.</p>
      <p><em>This article is general information, not legal advice.</em></p>
    </ArticleLayout>
  )
}
