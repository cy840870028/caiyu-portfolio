import { useEffect, useRef, useState } from 'react'

function TerminalWindow({
  title,
  children,
  className = '',
  onVisible,
}: {
  title: string
  children: React.ReactNode
  className?: string
  onVisible?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            onVisible?.()
          }
        })
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [onVisible])

  return (
    <div
      ref={ref}
      className={`rounded-lg border overflow-hidden ${className}`}
      style={{
        backgroundColor: '#0A0E1A',
        borderColor: 'rgba(0, 212, 255, 0.1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'scale(1)' : 'scale(0.95)',
        transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Top bar */}
      <div
        className="flex items-center px-3"
        style={{
          height: 40,
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          borderBottom: '1px solid rgba(0, 212, 255, 0.06)',
        }}
      >
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF5F56' }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#27CA40' }} />
        </div>
        <span className="absolute left-1/2 -translate-x-1/2 font-mono text-xs tracking-[0.08em] text-[#4A5568]">
          {title}
        </span>
      </div>
      {/* Content area */}
      <div className="p-6 font-mono text-[0.8125rem] font-medium leading-relaxed text-[#8B95A5]">
        {children}
      </div>
    </div>
  )
}

function TypingText({ text, speed = 20, startTyping = false }: { text: string; speed?: number; startTyping?: boolean }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    if (!startTyping) return
    let idx = 0
    const interval = setInterval(() => {
      idx++
      setDisplayed(text.slice(0, idx))
      if (idx >= text.length) clearInterval(interval)
    }, speed)
    return () => clearInterval(interval)
  }, [startTyping, text, speed])

  return (
    <span>
      {displayed}
      {startTyping && displayed.length < text.length && (
        <span className="animate-cursor-blink text-[#00D4FF]">_</span>
      )}
    </span>
  )
}

function CounterStat({
  target,
  label,
  delay,
  start,
}: {
  target: string
  label: string
  delay: number
  start: boolean
}) {
  const [current, setCurrent] = useState('0')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!start) return
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [start, delay])

  useEffect(() => {
    if (!visible) return
    const numericMatch = target.match(/[0-9]+/)
    if (!numericMatch) {
      setCurrent(target)
      return
    }
    const numVal = parseInt(numericMatch[0], 10)
    const prefix = target.slice(0, numericMatch.index)
    const suffix = target.slice((numericMatch.index || 0) + numericMatch[0].length)
    let frame = 0
    const duration = 1500
    const startTime = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(`${prefix}${Math.round(numVal * eased)}${suffix}`)
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [visible, target])

  return (
    <div
      className="flex flex-col items-center gap-1"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1)`,
      }}
    >
      <span className="font-display text-2xl font-normal gradient-text">{current}</span>
      <span className="font-mono text-xs tracking-[0.08em] text-[#4A5568]">{label}</span>
    </div>
  )
}

export default function Profile() {
  const sectionRef = useRef<HTMLElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)
  const [cardVisible, setCardVisible] = useState(false)
  const [statsStart, setStatsStart] = useState(false)
  const [typingStarted, setTypingStarted] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHeaderVisible(true)
            setCardVisible(true)
            setTimeout(() => setStatsStart(true), 600)
          }
        })
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const profileText = `> Initializing profile module...
> Loading operative data...

Name: Cai Yu
Role: AI Application Engineer
Status: Currently enrolled, actively developing

Focus Areas:
- Large Language Model applications
- RAG-based knowledge systems
- Deep Learning & Computer Vision
- Full-stack AI system engineering

> Profile loaded successfully.`

  const dataRows = [
    { label: 'ID::', value: 'CY-2024-0912' },
    { label: 'AFFILIATION::', value: '上海第二工业大学' },
    { label: 'PROGRAM::', value: '智能科学与技术' },
    { label: 'ENLISTED::', value: '2024/09' },
    { label: 'CLEARANCE::', value: 'Level 3' },
  ]

  return (
    <section
      ref={sectionRef}
      id="profile"
      className="relative"
      style={{
        minHeight: '100vh',
        paddingTop: '8rem',
        paddingBottom: '6rem',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12">
          {/* Left Column */}
          <div>
            {/* Section Header */}
            <div
              style={{
                opacity: headerVisible ? 1 : 0,
                transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span className="font-mono text-xs tracking-[0.08em] gradient-text">
                // 01
              </span>
              <h2
                className="font-display font-bold text-[#E8ECF1] mt-2 mb-4"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  letterSpacing: '0.02em',
                  lineHeight: 1.15,
                }}
              >
                OPERATIVE PROFILE
              </h2>
              <div className="w-20 h-[1px] gradient-rainbow mb-10" />
            </div>

            {/* Profile Card */}
            <div
              className="rounded-xl gradient-card overflow-hidden"
              style={{
                border: '1px solid rgba(0, 212, 255, 0.08)',
                padding: '2.5rem',
                boxShadow: '0 4px 24px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 212, 255, 0.1)',
                opacity: cardVisible ? 1 : 0,
                transform: cardVisible ? 'translateX(0)' : 'translateX(-40px)',
                transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Top accent */}
              <div className="w-full h-[2px] gradient-accent mb-6 -mt-10 mx-[-2.5rem]" style={{ width: 'calc(100% + 5rem)' }} />

              {/* Avatar */}
              <div className="flex items-start gap-4 mb-6">
                <img
                  src="/avatar-placeholder.png"
                  alt="Cai Yu"
                  className="w-[120px] h-[120px] rounded-full object-cover"
                  style={{
                    border: '2px solid #00D4FF',
                    boxShadow: '0 0 20px rgba(0, 212, 255, 0.4), 0 0 60px rgba(0, 212, 255, 0.15)',
                  }}
                />
                <div className="mt-2">
                  <h3 className="font-body text-[1.75rem] font-bold text-[#E8ECF1]">蔡宇</h3>
                  <span className="font-mono text-xs tracking-[0.08em] text-[#4A5568]">CAI YU</span>
                  <p className="font-body text-base text-[#00D4FF] mt-1">AI Application Engineer</p>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-[#27CA40] mt-2">
                    <span className="w-2 h-2 rounded-full bg-[#27CA40]" />
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-[1px] mb-4" style={{ backgroundColor: 'rgba(0, 212, 255, 0.06)' }} />

              {/* Data rows */}
              <div className="space-y-2">
                {dataRows.map((row) => (
                  <div key={row.label} className="flex gap-3">
                    <span className="font-mono text-xs tracking-[0.08em] text-[#4A5568] w-[110px] shrink-0">
                      {row.label}
                    </span>
                    <span className="font-mono text-xs tracking-[0.08em] text-[#8B95A5]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {/* Terminal Window */}
            <TerminalWindow
              title="profile_dossier.exe"
              onVisible={() => setTimeout(() => setTypingStarted(true), 300)}
            >
              <div className="whitespace-pre-line">
                <TypingText text={profileText} speed={20} startTyping={typingStarted} />
              </div>
            </TerminalWindow>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-4">
              {[
                { target: '3+', label: 'Projects Deployed', delay: 0 },
                { target: '5+', label: 'Core Technologies', delay: 200 },
                { target: 'L3', label: 'Clearance Level', delay: 400 },
                { target: '2024', label: 'Enlisted', delay: 600 },
              ].map((stat) => (
                <CounterStat
                  key={stat.label}
                  target={stat.target}
                  label={stat.label}
                  delay={stat.delay}
                  start={statsStart}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
