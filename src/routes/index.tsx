import { createFileRoute } from '@tanstack/react-router'
import { useRef } from 'react'
import { HeroSection } from '../components/HeroSection'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import {
  ProfileSection,
  RegionSection,
  Roadmap100Section,
  RoadmapFiveYearSection,
  RwProgramSection,
  TransparencySection,
  VisionMissionSection,
  ProgramsSection,
} from '../components/sections'
import { useMotionReveals } from '../hooks/useMotionReveals'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const pageRef = useRef<HTMLDivElement>(null)
  useMotionReveals(pageRef)

  return (
    <div ref={pageRef}>
      <a className="skip-link" href="#konten-utama">
        Langsung ke konten
      </a>
      <SiteHeader />
      <main id="konten-utama">
        <HeroSection />
        <ProfileSection />
        <VisionMissionSection />
        <ProgramsSection />
        <RwProgramSection />
        <Roadmap100Section />
        <RoadmapFiveYearSection />
        <RegionSection />
        <TransparencySection />
      </main>
      <SiteFooter />
    </div>
  )
}
