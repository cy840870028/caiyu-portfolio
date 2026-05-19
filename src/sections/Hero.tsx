import { useEffect, useRef, useState, useCallback, memo } from 'react'
import { ChevronDown } from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Particle canvas — isolated in a dedicated micro-component          */
/* ------------------------------------------------------------------ */
const ParticleCanvas = memo(function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const dpr = window.devicePixelRatio || 1

    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const PARTICLE_COUNT = 120
    const CONNECTION_DIST = 120
    const MOUSE_REPULSE = 150

    interface Particle {
      x: number; y: number; vx: number; vy: number; size: number;
    }

    const particles: Particle[] = []
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: 1 + Math.random() * 2,
      })
    }

    const mouse = { x: -9999, y: -9999 }
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    window.addEventListener('mousemove', handleMouseMove)

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1
        if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1

        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < MOUSE_REPULSE && dist > 0) {
          const force = (MOUSE_REPULSE - dist) / MOUSE_REPULSE * 0.8
          p.x += (dx / dist) * force
          p.y += (dy / dist) * force
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0, 212, 255, 0.4)'
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < CONNECTION_DIST) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.1 * (1 - d / CONNECTION_DIST)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 2,
      }}
    />
  )
})

/* ------------------------------------------------------------------ */
/*  Decorative floating shapes — isolated + memoised                    */
/* ------------------------------------------------------------------ */
const FloatingShapes = memo(function FloatingShapes() {
  return (
    <>
      <div
        className="absolute animate-rotate"
        style={{
          top: '15%', left: '8%',
          width: 40, height: 40,
          border: '1px solid rgba(0, 212, 255, 0.15)',
          opacity: 0.15,
          animationDuration: '25s',
        }}
      />
      <div
        className="absolute animate-float"
        style={{
          top: '20%', right: '12%',
          width: 0, height: 0,
          borderLeft: '15px solid transparent',
          borderRight: '15px solid transparent',
          borderBottom: '26px solid rgba(0, 212, 255, 0.15)',
          opacity: 0.15,
        }}
      />
      <div
        className="absolute animate-rotate"
        style={{
          bottom: '25%', left: '12%',
          width: 30, height: 30,
          border: '1px solid rgba(123, 97, 255, 0.15)',
          opacity: 0.15,
          animationDuration: '30s',
          animationDirection: 'reverse',
        }}
      />
      <div
        className="absolute animate-float"
        style={{
          bottom: '30%', right: '8%',
          width: 0, height: 0,
          borderLeft: '12px solid transparent',
          borderRight: '12px solid transparent',
          borderBottom: '20px solid rgba(255, 60, 172, 0.12)',
          opacity: 0.12,
          animationDelay: '1s',
        }}
      />
    </>
  )
})

/* ------------------------------------------------------------------ */
/*  Main Hero component                                                 */
/* ------------------------------------------------------------------ */
export default function Hero() {
  const [statusText, setStatusText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const [showName, setShowName] = useState(false)
  const [showRole, setShowRole] = useState(false)
  const [showBadges, setShowBadges] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const fullStatus = '[ SYSTEM ONLINE ]'

  /* typing effect */
  useEffect(() => {
    let idx = 0
    const interval = setInterval(() => {
      idx++
      setStatusText(fullStatus.slice(0, idx))
      if (idx >= fullStatus.length) {
        clearInterval(interval)
        // cursor blinks 3 times then disappears
        let blinks = 0
        const blinkInterval = setInterval(() => {
          blinks++
          setShowCursor(blinks % 2 === 0)
          if (blinks >= 6) {
            clearInterval(blinkInterval)
            setShowCursor(false)
            setShowName(true)
          }
        }, 530)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  /* Sequential reveals */
  useEffect(() => {
    if (!showName) return
    const t1 = setTimeout(() => setShowRole(true), 800)
    const t2 = setTimeout(() => setShowBadges(true), 1300)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [showName])

  /* Scroll listener for chevron fade */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  /* Name character animation */
  const nameChars = 'CAI YU'.split('')

  const handleScrollDown = useCallback(() => {
    const el = document.getElementById('profile')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center gradient-hero overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(/hero-bg-pattern.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.05,
          zIndex: 1,
        }}
      />

      <ParticleCanvas />
      <FloatingShapes />

      {/* Content */}
      <div className="relative text-center max-w-[900px] px-6" style={{ zIndex: 10 }}>
        {/* Terminal Status Bar */}
        <div className="h-6 mb-6">
          <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF]">
            {statusText}
            {showCursor && <span className="animate-cursor-blink">_</span>}
          </span>
        </div>

        {/* Hero Name */}
        <h1
          className="font-display font-bold uppercase text-[#E8ECF1] mb-6"
          style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            letterSpacing: '0.02em',
            lineHeight: 1.1,
            textShadow: '0 0 10px rgba(0, 212, 255, 0.5), 0 0 40px rgba(0, 212, 255, 0.3)',
          }}
        >
          {nameChars.map((char, i) => (
            <span
              key={i}
              className="inline-block transition-all duration-600"
              style={{
                opacity: showName ? 1 : 0,
                transform: showName ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: `${0.5 + i * 0.04}s`,
                transitionDuration: '0.6s',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                width: char === ' ' ? '0.3em' : undefined,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        {/* Chinese name */}
        <div
          className="font-display text-2xl text-[#8B95A5] mb-8"
          style={{
            opacity: showName ? 1 : 0,
            transform: showName ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
          }}
        >
          蔡宇
        </div>

        {/* Role Tagline */}
        <p
          className="font-body text-[1.25rem] font-semibold text-[#8B95A5] mb-8"
          style={{
            letterSpacing: '0.1em',
            opacity: showRole ? 1 : 0,
            transform: showRole ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          AI Application Engineer // Student // Smart Intelligence
        </p>

        {/* Status Indicators */}
        <div
          className="flex flex-wrap items-center justify-center gap-8"
          style={{
            opacity: showBadges ? 1 : 0,
            transform: showBadges ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {[
            { dot: '#27CA40', text: 'STATUS: ONLINE' },
            { dot: '#00D4FF', text: 'CLEARANCE: L3' },
            { dot: '#7B61FF', text: 'LOCATION: SHANGHAI' },
          ].map((badge, i) => (
            <span
              key={i}
              className="font-mono text-xs tracking-[0.08em] text-[#8B95A5] flex items-center gap-2"
              style={{
                opacity: showBadges ? 1 : 0,
                transition: `opacity 0.4s ease ${0.4 + i * 0.15}s`,
              }}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: badge.dot }} />
              {badge.text}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-300 cursor-pointer"
        style={{
          zIndex: 10,
          opacity: scrolled ? 0 : 1,
          pointerEvents: scrolled ? 'none' : 'auto',
        }}
      >
        <ChevronDown className="w-5 h-5 text-[#4A5568] animate-float-slow" />
        <span className="font-mono text-[0.75rem] tracking-[0.08em] text-[#4A5568]">
          SCROLL TO ACCESS
        </span>
      </button>
    </section>
  )
}
