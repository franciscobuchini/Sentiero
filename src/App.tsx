import { useState } from 'react'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Journeys } from './components/Journeys'
import { LegalModal, type LegalTopic } from './components/LegalModal'
import { Navbar } from './components/Navbar'
import { ProcessAndServices } from './components/ProcessAndServices'
import { ReviewsAndFaq } from './components/ReviewsAndFaq'
import { StorySection } from './components/StorySection'

export function App() {
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null)

  return (
    <div className="min-h-screen overflow-x-clip bg-alabaster text-ink">
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <ProcessAndServices />
        <Journeys />
        <ReviewsAndFaq />
        <ContactSection onOpenLegal={setLegalTopic} />
      </main>
      <Footer onOpenLegal={setLegalTopic} />
      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </div>
  )
}

export default App
