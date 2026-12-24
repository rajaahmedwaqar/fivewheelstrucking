import { Link } from 'react-router-dom'
import ArticleLayout, { Checklist } from '../../components/ArticleLayout.jsx'
import { article } from '../../data/articles.js'

const A = article('/blog/spot-rates-vs-contract-freight')

export default function SpotVsContract() {
  return (
    <ArticleLayout
      article={A}
      lead="Spot freight pays what the market pays today. Contract freight pays a rate agreed in advance. Neither is better in every case. Small carriers usually do best by knowing which one fits the week they are having."
      toc={[
        ['what', 'What each one is'],
        ['payment', 'How payment differs'],
        ['spot-works', 'When spot works'],
        ['spot-fails', 'When spot does not work'],
        ['mix', 'Why many small carriers mix both'],
        ['checklist', 'Which fits me? A short checklist'],
        ['next', 'What to do next'],
      ]}
      cta="Want loads, not just advice?"
    >
      <h2 id="what">What each one is</h2>
      <p><strong>Spot freight</strong> is a load booked one at a time, at the rate on offer that day, usually through a load board or a broker call. The rate moves with supply and demand, and you can say no to any load.</p>
      <p><strong>Contract freight</strong> is freight you haul for a shipper or broker under an agreed rate, often for a set period or a set lane. You get a steadier rate and, usually, steadier volume. You may also accept terms that limit how you can say no.</p>

      <h2 id="payment">How payment differs</h2>
      <p>With either type, the rate confirmation for each load sets what you are paid and when. What differs is how the rate is set and how predictable it is.</p>
      <ul>
        <li>Spot: the rate is negotiated load by load. You can push for more, and you can also be offered less.</li>
        <li>Contract: the rate is set by the agreement. Check how long it lasts, what happens if volume drops, and whether a fuel adjustment applies.</li>
        <li>Payment timing depends on the customer, not on the freight type. Check days-to-pay on every rate con either way.</li>
      </ul>

      <h2 id="spot-works">When spot works</h2>
      <ul>
        <li><strong>Seasonal surges.</strong> When more freight needs moving than there are trucks, spot rates tend to rise. Check what the lane is paying now, from your own load board and your dispatcher, before you assume a surge.</li>
        <li><strong>Repositioning.</strong> A spot load can bring you out of a weak area and back toward one with more freight, when the contract work is thin.</li>
        <li><strong>Filling gaps.</strong> Between contract loads, a spot load can keep the truck earning instead of waiting.</li>
        <li><strong>Testing a new lane.</strong> Spot loads let you try a lane before you commit to it.</li>
      </ul>

      <h2 id="spot-fails">When spot does not work</h2>
      <ul>
        <li><strong>Slow seasons.</strong> Rates can fall and the same lane can pay less than it did last month.</li>
        <li><strong>Stranded loads.</strong> A cheap load into an area with little outbound freight can leave you with a long deadhead home.</li>
        <li><strong>Your cash flow is tight.</strong> If you need predictable income to cover truck payments and insurance, a week of poor spot loads hurts.</li>
        <li><strong>The extra work.</strong> Finding, vetting and negotiating each load takes time. Check the broker before you book, and read the rate con on every load.</li>
      </ul>

      <h2 id="mix">Why many small carriers mix both</h2>
      <p>Contract freight gives the truck a floor. Spot freight gives you room to earn more when the market is strong and to fill days the contract leaves empty. A common pattern is contract work for the base of the week and spot loads for the gaps. How much of each depends on your lanes, your cash needs and how much time you can spend on sourcing.</p>

      <h2 id="checklist">Which fits me? A short checklist</h2>
      <p>Tick the ones that apply to you.</p>
      <Checklist items={[
        'I need a predictable weekly income to cover fixed costs. Lean toward contract.',
        'I am new and have no broker history yet. Start with spot while you build references, and ask about contract work as you go.',
        'I run a lane I know well and can price it myself. Spot gives you room to earn more.',
        'I am often empty in one direction. Use spot loads to cover the backhaul.',
        'I have little time to source loads. A dispatcher or a contract lane saves hours.',
        'My home area has seasonal swings. Plan for a mix, and keep reserves for slow weeks.',
      ]} />
      <p>If the first item describes you, contract is probably your base. If most of the others do, plan on a mix of both.</p>

      <h2 id="next">What to do next</h2>
      <p>List your last ten loads and mark which were spot and which were contract. Then compare the rate per mile, the deadhead and the days-to-pay. Your own numbers show which type has been working for your truck.</p>
      <p>Our <Link to="/pricing">Pricing page</Link> explains how FiveWheels charges, and the <Link to="/how-it-works">How It Works page</Link> shows how we find loads.</p>
      <p><em>This article is general information, not financial advice. We do not quote market rates here because they change daily.</em></p>
    </ArticleLayout>
  )
}
