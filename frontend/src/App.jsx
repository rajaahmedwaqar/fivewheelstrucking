import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import AreasWeServe from './pages/AreasWeServe.jsx'
import Blog from './pages/Blog.jsx'
import BlogPostSample from './pages/BlogPostSample.jsx'
import Contact from './pages/Contact.jsx'
import DriverStories from './pages/DriverStories.jsx'
import Faq from './pages/Faq.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Pricing from './pages/Pricing.jsx'
import Privacy from './pages/Privacy.jsx'
import Services from './pages/Services.jsx'
import Terms from './pages/Terms.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="areas-we-serve" element={<AreasWeServe />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog-post-sample" element={<BlogPostSample />} />
          <Route path="contact" element={<Contact />} />
          <Route path="driver-stories" element={<DriverStories />} />
          <Route path="faq" element={<Faq />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="services" element={<Services />} />
          <Route path="terms" element={<Terms />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
