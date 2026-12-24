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
<p>When you submit a form or call us, we may collect your name, phone number, email, MC/DOT number, equipment type, number of trucks and preferred lanes.</p>
<h2>How we use it</h2>
<p>We use this information to contact you about dispatch services, set up your carrier file and improve our service. We do not sell your personal information.</p>
<h2>Sharing</h2>
<p>We share information with brokers and service providers only as needed to book loads and process paperwork on your behalf.</p>
<h2>Cookies and analytics</h2>
<p>This site may use cookies and analytics tools. [List the tools used.] </p>
<h2>Your choices</h2>
<p>You can ask us to update or delete your information by contacting us at <a href="mailto:dispatch@fivewheelstrucking.example">dispatch@fivewheelstrucking.example</a>.</p>
<h2>Contact</h2>
<p>FiveWheels Trucking, {CONTACT.address.join(", ")}. Phone: <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.</p>
</article>
</div>
</section> 
    </Page>
  )
}
