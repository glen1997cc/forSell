import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Capabilities from './components/Capabilities'
import Workflow from './components/Workflow'
import FeatureSections from './components/FeatureSections'
import SalesPlans from './components/SalesPlans'
import AppDownload from './components/AppDownload'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Background from './components/Background'

export default function App() {
  return (
    <>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Capabilities />
        <Workflow />
        <FeatureSections />
        <SalesPlans />
        <AppDownload />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
