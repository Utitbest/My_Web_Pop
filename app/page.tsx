import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { ContactSection } from "@/components/sections/contact-section"
import { Footer } from "@/components/footer"
import { Interactive } from "@/components/Interactive"
import { FloatingOrbs } from "@/components/floating-orbs"
import { FloatingTechIcons } from "@/components/floating-tech-icons"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <Interactive />
      <FloatingOrbs />
      <FloatingTechIcons/>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
