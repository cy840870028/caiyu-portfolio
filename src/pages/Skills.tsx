import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroSection from '@/components/skills/HeroSection'
import CharacterStats from '@/components/skills/CharacterStats'
import SkillTree from '@/components/skills/SkillTree'
import RadarChartSection from '@/components/skills/RadarChartSection'
import KnowledgeBase from '@/components/skills/KnowledgeBase'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Page entrance fade
    const page = pageRef.current
    if (!page) return

    gsap.fromTo(
      page,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out',
      }
    )
  }, [])

  return (
    <div ref={pageRef} style={{ opacity: 0 }}>
      <HeroSection />
      <CharacterStats />
      <SkillTree />
      <RadarChartSection />
      <KnowledgeBase />
    </div>
  )
}
