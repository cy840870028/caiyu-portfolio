import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ParticleCanvas from './ParticleCanvas'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const breadcrumbRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const title = titleRef.current
    const subtitle = subtitleRef.current
    const breadcrumb = breadcrumbRef.current
    if (!section || !title || !subtitle || !breadcrumb) return

    const ctx = gsap.context(() => {
      // Split title into characters
      const text = title.textContent || ''
      title.innerHTML = ''
      const chars: HTMLSpanElement[] = []
      for (let i = 0; i < text.length; i++) {
        const span = document.createElement('span')
        span.textContent = text[i] === ' ' ? '\u00A0' : text[i]
        span.style.display = 'inline-block'
        span.style.opacity = '0'
        title.appendChild(span)
        chars.push(span)
      }

      // Breadcrumb fade in
      gsap.to(breadcrumb, {
        opacity: 1,
        duration: 0.3,
        delay: 0.2,
      })

      // Title character stagger animation
      gsap.to(chars, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.03,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        delay: 0.2,
      })
      // Set initial state
      gsap.set(chars, { y: 40, opacity: 0 })
      gsap.to(chars, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.03,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        delay: 0.2,
      })

      // Subtitle fade up
      gsap.fromTo(
        subtitle,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          delay: 0.6,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={sectionRef}
      className="relative flex items-center justify-center overflow-hidden"
      style={{
        height: '50vh',
        minHeight: '400px',
        background: 'linear-gradient(135deg, #080A14 0%, #0D1321 40%, #111827 100%)',
      }}
    >
      <ParticleCanvas />

      <div className="relative text-center px-6" style={{ zIndex: 2 }}>
        {/* Breadcrumb */}
        <span
          ref={breadcrumbRef}
          className="block font-mono text-xs tracking-[0.08em] uppercase mb-6"
          style={{ color: '#4A5568', opacity: 0 }}
        >
          MAIN TERMINAL &gt; 技能矩阵 CAPABILITY MATRIX
        </span>

        {/* Title */}
        <h1
          ref={titleRef}
          className="font-display uppercase tracking-[0.02em] leading-[1.15] text-glow-cyan"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#E8ECF1',
            textShadow: '0 0 10px rgba(0, 212, 255, 0.5), 0 0 40px rgba(0, 212, 255, 0.3)',
            animation: 'glow-pulse 3s ease-in-out infinite',
          }}
        >
          技能矩阵 CAPABILITY MATRIX
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mt-6 font-body text-lg tracking-[0.01em] leading-[1.7]"
          style={{ color: '#8B95A5', opacity: 0 }}
        >
          Complete Technical Dossier // Skill Classification &amp; Proficiency Analysis
        </p>
      </div>
    </div>
  )
}
