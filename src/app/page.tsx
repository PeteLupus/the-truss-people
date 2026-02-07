import { ContactSection } from "@/components/contact-section"
import { LandingHero } from "@/components/landing-hero"
import { ServicesSection } from "@/components/services-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans">
      <LandingHero />
      <ServicesSection />
      <ContactSection />
    </main>
  )
}
