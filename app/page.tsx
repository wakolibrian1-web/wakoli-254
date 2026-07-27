import { ParticleBackground } from "@/components/particle-background"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Pillars } from "@/components/pillars"
import { FeaturedWork } from "@/components/featured-work"
import { StudioLab } from "@/components/studio-lab"
import { Connect } from "@/components/connect"
import { Footer } from "@/components/footer"
import { WhatsAppWidget } from "@/components/whatsapp-widget"

export default function Page() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ParticleBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Pillars />
          <FeaturedWork />
          <StudioLab />
          <Connect />
        </main>
        <Footer />
      </div>
      <WhatsAppWidget />
    </div>
  )
}
