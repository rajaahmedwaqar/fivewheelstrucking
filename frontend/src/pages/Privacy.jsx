import { CONTACT } from '../lib/contact.js'
import Page from '../components/Page.jsx'
import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <Page
      title="Privacy Policy | FiveWheels Trucking"
      description="The FiveWheels Trucking privacy policy: what information we collect through this website and how it is used."
      crumbs={[['Privacy policy','/privacy']]}
    >
 <section className="page-hero">
<div className="container">
<nav className="crumbs" aria-label="Breadcrumb">
<Link to="/">Home</Link>
<span aria-hidden="true">/</span>
<span>Privacy Policy</span>
</nav>
<h1>Privacy policy</h1>
<p className="lead">How we handle the information you share with us. Last updated: [date].</p>
</div>
</section>
<section className="sec sec--angle s-paper">
<div className="container">
<div className="tool-note" style={{ "maxWidth": "740px", "marginBottom": "2rem" }}>
<strong>Placeholder legal text.</strong> Have a lawyer review and complete it before launch.</div>
<article className="prose">
<h2>What we collect</h2>
<p>When you fill in the carrier form on this website, we collect your name, phone number, equipment type and number of trucks. If you choose to give them, we also collect your MC or DOT number, preferred lanes and any message you write. The website does not ask for an email address, payment details, a Social Security number or a driver's license number.</p>
<p>If you call or email us, we receive the information you choose to share in that call or email.</p>
<h2>How we use it</h2>
<p>We use this information to contact you about dispatch services, set up your carrier file and improve our service. We do not sell your personal information.</p>
<h2>How it is stored</h2>
<p>Form submissions are sent to our server over an encrypted (HTTPS) connection and saved in a database that is not publicly accessible. When you send the form, our dispatch team may also receive your details by email so we can call you back.</p>
<h2>Sharing</h2>
<p>We share information with brokers and service providers only as needed to book loads and process paperwork on your behalf.</p>
<p>We also use service providers to host this website, store form submissions and deliver our email.</p>
<h2>Cookies and analytics</h2>
<p>This website does not use cookies, analytics tools or advertising trackers, and it does not load scripts from other companies.</p>
<p>To protect the form from abuse, our server keeps your IP address in memory for up to 15 minutes to limit how many forms can be sent. Like most websites, our hosting provider's servers may also keep standard technical logs, such as IP addresses and the pages requested.</p>
<h2>Your choices</h2>
<p>You can ask us to update or delete your information by emailing <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or calling <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.</p>
<h2>Contact</h2>
<p>FiveWheels Trucking, {CONTACT.address.join(", ")}. Phone: <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>. Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
</article>
</div>
</section> 
    </Page>
  )
}
