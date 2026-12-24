import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import AreasWeServe from './pages/AreasWeServe.jsx'
import Blog from './pages/Blog.jsx'
import BlogRateConfirmation from './pages/BlogRateConfirmation.jsx'
import Contact from './pages/Contact.jsx'
import DriverStories from './pages/DriverStories.jsx'
import Faq from './pages/Faq.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import NotFound from './pages/NotFound.jsx'
import Pricing from './pages/Pricing.jsx'
import Privacy from './pages/Privacy.jsx'
import Services from './pages/Services.jsx'
import Terms from './pages/Terms.jsx'
import TruckDispatchGuide from './pages/TruckDispatchGuide.jsx'
import DetentionPay from './pages/articles/DetentionPay.jsx'
import SpotVsContract from './pages/articles/SpotVsContract.jsx'
import NewAuthorityChecklist from './pages/articles/NewAuthorityChecklist.jsx'
import BrokerRedFlags from './pages/articles/BrokerRedFlags.jsx'
import WinterLanes from './pages/articles/WinterLanes.jsx'
import { DRIVER_STORIES_LIVE, TERMS_LIVE } from './lib/features.js'

// The routes are shared with the server-side prerender (entry-server.jsx), which writes one static HTML file per
// path listed in src/seo/routes.js. Add a page in both places.
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="truck-dispatch-guide" element={<TruckDispatchGuide />} />
        <Route path="areas-we-serve" element={<AreasWeServe />} />
        <Route path="faq" element={<Faq />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/how-to-read-a-rate-confirmation" element={<BlogRateConfirmation />} />
        <Route path="blog/detention-pay-what-to-log" element={<DetentionPay />} />
        <Route path="blog/spot-rates-vs-contract-freight" element={<SpotVsContract />} />
        <Route path="blog/new-authority-checklist" element={<NewAuthorityChecklist />} />
        <Route path="blog/five-signs-a-broker-is-a-bad-bet" element={<BrokerRedFlags />} />
        <Route path="blog/winter-lanes-planning-loads" element={<WinterLanes />} />
        {DRIVER_STORIES_LIVE && <Route path="driver-stories" element={<DriverStories />} />}
        <Route path="privacy" element={<Privacy />} />
        {TERMS_LIVE && <Route path="terms" element={<Terms />} />}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
