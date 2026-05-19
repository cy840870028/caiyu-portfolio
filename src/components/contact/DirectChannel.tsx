import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail } from 'lucide-react'

interface AccessCardProps {
  icon: React.ReactNode
  label: string
  value: string
  subtitle: string
  accentColor: string
  glowShadow: string
  statusDot: string
  statusText: string
  delay?: number
  onCopy: () => void
  copied: boolean
}

function AccessCard({
  icon,
  label,
  value,
  subtitle,
  accentColor,
  glowShadow,
  statusDot,
  statusText,
  delay = 0,
  onCopy,
  copied,
}: AccessCardProps) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isVisible ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
      className="group relative flex-1 min-w-[280px]"
    >
      {/* Holographic shimmer overlay */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${accentColor}0D 0%, #7B61FF0D 50%, #FF3CAC0D 100%)`,
          backgroundSize: '200% 200%',
          animation: 'holographic-shift 4s ease infinite',
          borderRadius: '12px',
        }}
      />

      <div
        className="relative h-full p-8 md:p-10 rounded-xl transition-all duration-300"
        style={{
          background: 'linear-gradient(180deg, rgba(13,17,23,0.9) 0%, rgba(8,10,20,0.95) 100%)',
          border: `1px solid ${accentColor}26`,
          boxShadow: 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = `${accentColor}4D`
          e.currentTarget.style.transform = 'translateY(-6px)'
          e.currentTarget.style.boxShadow = glowShadow
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = `${accentColor}26`
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = 'none'
        }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] rounded-t-xl"
          style={{
            background: `linear-gradient(90deg, ${accentColor} 0%, #7B61FF 100%)`,
            opacity: 0.6,
          }}
        />

        {/* Icon */}
        <div
          className="mb-6"
          style={{
            color: accentColor,
            filter: `drop-shadow(0 0 10px ${accentColor}66)`,
          }}
        >
          {icon}
        </div>

        {/* Label */}
        <div
          className="font-mono text-xs uppercase tracking-[0.2em] mb-3"
          style={{ color: accentColor }}
        >
          {label}
        </div>

        {/* Value */}
        <div
          className="font-mono text-2xl md:text-[1.75rem] font-bold mb-2 break-all"
          style={{ color: '#E8ECF1', letterSpacing: '0.01em', lineHeight: 1.3 }}
        >
          {value}
        </div>

        {/* Subtitle */}
        <div
          className="font-body text-sm mb-6"
          style={{ color: '#4A5568' }}
        >
          {subtitle}
        </div>

        {/* Copy button */}
        <button
          onClick={onCopy}
          className="font-mono text-xs uppercase tracking-[0.08em] transition-all duration-200"
          style={{
            color: copied ? '#27CA40' : accentColor,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => {
            if (!copied) {
              e.currentTarget.style.textShadow = `0 0 10px ${accentColor}80`
              e.currentTarget.style.textDecoration = 'underline'
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.textShadow = 'none'
            e.currentTarget.style.textDecoration = 'none'
          }}
        >
          {copied ? '[COPIED \u2713]' : '[COPY TO CLIPBOARD]'}
        </button>

        {/* Status badge */}
        <div className="absolute bottom-6 right-6 flex items-center gap-1.5">
          <span style={{ color: statusDot }}>{'\u25CF'}</span>
          <span
            className="font-mono text-xs uppercase tracking-[0.08em]"
            style={{ color: statusDot }}
          >
            {statusText}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function DirectChannel() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (headerRef.current) observer.observe(headerRef.current)
    return () => observer.disconnect()
  }, [])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('840870028@qq.com')
    } catch {
      const ta = document.createElement('textarea')
      ta.value = '840870028@qq.com'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }, [])

  const handleCopyPhone = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('15821415582')
    } catch {
      const ta = document.createElement('textarea')
      ta.value = '15821415582'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiedPhone(true)
    setTimeout(() => setCopiedPhone(false), 2000)
  }, [])

  return (
    <section
      className="relative px-6 lg:px-12"
      style={{
        paddingTop: '6rem',
        paddingBottom: '6rem',
        backgroundColor: '#080A14',
      }}
    >
      <div className="max-w-[1000px] mx-auto">
        {/* Section header */}
        <div ref={headerRef} className="mb-12">
          {headerVisible && (
            <>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                className="font-display text-2xl md:text-3xl uppercase tracking-[0.04em] mb-2"
                style={{ color: '#E8ECF1', lineHeight: 1.2 }}
              >
                直接频道 DIRECT CHANNELS
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="font-body text-sm mb-4"
                style={{ color: '#8B95A5' }}
              >
                Immediate contact methods
              </motion.p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="h-[1px] w-20 gradient-rainbow origin-left"
              />
            </>
          )}
        </div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-6">
          <AccessCard
            icon={<Phone size={32} />}
            label="DIRECT LINE"
            value="15821415582"
            subtitle="Telephone / WeChat"
            accentColor="#00D4FF"
            glowShadow="0 0 20px rgba(0, 212, 255, 0.4), 0 0 60px rgba(0, 212, 255, 0.15)"
            statusDot="#27CA40"
            statusText="AVAILABLE"
            delay={0}
            onCopy={handleCopyPhone}
            copied={copiedPhone}
          />
          <AccessCard
            icon={<Mail size={32} />}
            label="SECURE MAIL"
            value="840870028@qq.com"
            subtitle="Email / QQ"
            accentColor="#7B61FF"
            glowShadow="0 0 20px rgba(123, 97, 255, 0.4), 0 0 60px rgba(123, 97, 255, 0.15)"
            statusDot="#00D4FF"
            statusText="CHECKED DAILY"
            delay={0.15}
            onCopy={handleCopyEmail}
            copied={copiedEmail}
          />
        </div>
      </div>

      {/* Holographic animation keyframes - injected via style tag */}
      <style>{`
        @keyframes holographic-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </section>
  )
}
