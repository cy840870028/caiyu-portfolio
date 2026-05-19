import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useTypingSequence } from './useTyping'
import { Phone, Mail } from 'lucide-react'

const TERMINAL_CONTENT = [
  'run contact_data.exe',
  'Loading contact database...',
  '',
  '\u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557',
  '\u2551         OPERATIVE CONTACT DATA            \u2551',
  '\u2560\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2563',
  '\u2551                                           \u2551',
  '\u2551  NAME:     Cai Yu (\u8521\u5B87)                  \u2551',
  '\u2551  ROLE:     AI Application Engineer        \u2551',
  '\u2551  STATUS:   \u25CF AVAILABLE                    \u2551',
  '\u2551                                           \u2551',
  '\u2560\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2563',
  '\u2551         DIRECT CONTACT CHANNELS           \u2551',
  '\u2560\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2563',
  '\u2551                                           \u2551',
  '\u2551  [TEL]   15821415582          [复制 COPY] \u2706   \u2551',
  '\u2551  [MAIL]  840870028@qq.com     [复制 COPY] \u2709   \u2551',
  '\u2551                                           \u2551',
  '\u2560\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2563',
  '\u2551         ACADEMIC AFFILIATION              \u2551',
  '\u2560\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2563',
  '\u2551                                           \u2551',
  '\u2551  [INST]  \u4E0A\u6D77\u7B2C\u4E8C\u5DE5\u4E1A\u5927\u5B66                  \u2551',
  '\u2551  [DEPT]  \u667A\u80FD\u79D1\u5B66\u4E0E\u6280\u672F                    \u2551',
  '\u2551  [PRG]   Bachelor\u2019s Program               \u2551',
  '\u2551  [PER]   2024/09 \u2014 Present                \u2551',
  '\u2551                                           \u2551',
  '\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255D',
  '',
  'Data loaded successfully.',
  'Click [复制 COPY] buttons to copy to clipboard.',
]

export default function CommandInterface() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)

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
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const { displayedLines, done } = useTypingSequence(TERMINAL_CONTENT, {
    speed: 10,
    lineDelay: 100,
    enabled: isVisible,
  })

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('840870028@qq.com')
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Fallback
      const ta = document.createElement('textarea')
      ta.value = '840870028@qq.com'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    }
  }, [])

  const handleCopyPhone = useCallback(async () => {
    try {
      await navigator.clipboard.writeText('15821415582')
      setCopiedPhone(true)
      setTimeout(() => setCopiedPhone(false), 2000)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = '15821415582'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopiedPhone(true)
      setTimeout(() => setCopiedPhone(false), 2000)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative px-6 lg:px-12"
      style={{
        paddingTop: '6rem',
        paddingBottom: '6rem',
        backgroundColor: '#080A14',
      }}
    >
      <div className="max-w-[900px] mx-auto">
        {/* Section header */}
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#4A5568' }}>
              <span className="gradient-text">// 04</span>
              {' \u2014 通讯频道 COMMUNICATION CHANNEL'}
            </span>
          </motion.div>
        )}

        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          style={{
            background: '#0A0E1A',
            border: '1px solid rgba(0, 212, 255, 0.1)',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          {/* Terminal top bar */}
          <div
            className="flex items-center px-3"
            style={{
              height: '40px',
              backgroundColor: 'rgba(13, 17, 23, 0.9)',
              borderBottom: '1px solid rgba(0, 212, 255, 0.06)',
            }}
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-3 h-3 rounded-full"
                style={{ backgroundColor: '#FF5F56' }}
              />
              <span
                className="inline-block w-3 h-3 rounded-full"
                style={{ backgroundColor: '#FFBD2E' }}
              />
              <span
                className="inline-block w-3 h-3 rounded-full"
                style={{ backgroundColor: '#27CA40' }}
              />
            </div>
            <span
              className="font-mono text-xs tracking-[0.08em] mx-auto pr-16"
              style={{ color: '#4A5568' }}
            >
              contact_data.exe
            </span>
          </div>

          {/* Terminal content */}
          <div
            className="p-6 font-mono text-sm leading-7 overflow-x-auto"
            style={{ color: '#8B95A5' }}
          >
            {displayedLines.map((line, i) => (
              <div key={i} className="whitespace-pre">
                {line.startsWith('run') ? (
                  <span>
                    <span className="text-[#00D4FF]">&gt; </span>
                    <span className="text-[#E8ECF1]">{line}</span>
                  </span>
                ) : line.includes('[复制 COPY]') ? (
                  <span>
                    {line.split('[复制 COPY]')[0]}
                    <button
                      onClick={() => {
                        if (line.includes('[TEL]')) handleCopyPhone()
                        else handleCopyEmail()
                      }}
                      className="font-mono text-xs tracking-[0.08em] transition-all duration-200 hover:underline"
                      style={{
                        color: '#00D4FF',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {line.includes('[TEL]') && copiedPhone ? '[COPIED \u2713]' : line.includes('[MAIL]') && copiedEmail ? '[COPIED \u2713]' : '[复制 COPY]'}
                    </button>
                    {line.includes('[TEL]') ? (
                      <span className="ml-1">
                        <Phone size={14} className="inline text-[#00D4FF]" />
                      </span>
                    ) : line.includes('[MAIL]') ? (
                      <span className="ml-1">
                        <Mail size={14} className="inline text-[#00D4FF]" />
                      </span>
                    ) : null}
                  </span>
                ) : line.includes('\u25CF AVAILABLE') ? (
                  <span>
                    {line.split('\u25CF')[0]}
                    <span style={{ color: '#27CA40' }}>{'\u25CF'}</span>
                    <span style={{ color: '#27CA40' }}> AVAILABLE</span>
                    {line.split('AVAILABLE')[1] || ''}
                  </span>
                ) : line.includes('\u2554') || line.includes('\u2557') || line.includes('\u2560') || line.includes('\u255A') || line.includes('\u2550') || line.includes('\u2551') || line.includes('\u255D') || line.includes('\u2563') ? (
                  <span style={{ color: '#00D4FF', opacity: 0.7 }}>{line}</span>
                ) : line.includes('OPERATIVE CONTACT DATA') || line.includes('DIRECT CONTACT CHANNELS') || line.includes('ACADEMIC AFFILIATION') ? (
                  <span className="text-[#00D4FF]" style={{ opacity: 0.9 }}>{line}</span>
                ) : line.includes('[OK]') ? (
                  <span>
                    {line.split('[OK]')[0]}
                    <span style={{ color: '#27CA40' }}>[OK]</span>
                  </span>
                ) : line.includes('Data loaded') || line.includes('Click') ? (
                  <span style={{ color: '#4A5568' }}>{line}</span>
                ) : (
                  line
                )}
              </div>
            ))}

            {/* Blinking cursor after typing */}
            {done && (
              <div className="flex items-center gap-1 mt-2">
                <span className="text-[#00D4FF]">&gt;</span>
                <span
                  className="inline-block w-[8px] h-[18px]"
                  style={{
                    backgroundColor: '#00D4FF',
                    animation: 'cursor-blink 530ms steps(1) infinite',
                  }}
                />
              </div>
            )}
          </div>
        </motion.div>

        {/* Interactive Copy Buttons */}
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-8"
          >
            <CopyButton label="复制邮箱 Copy Email" onClick={handleCopyEmail} copied={copiedEmail} variant="primary" />
            <CopyButton label="复制电话 Copy Phone" onClick={handleCopyPhone} copied={copiedPhone} variant="secondary" />
            <CopyAllButton />
          </motion.div>
        )}
      </div>
    </section>
  )
}

function CopyButton({
  label,
  onClick,
  copied,
  variant,
}: {
  label: string
  onClick: () => void
  copied: boolean
  variant: 'primary' | 'secondary'
}) {
  const borderColor = variant === 'primary' ? '#00D4FF' : '#7B61FF'
  const glowClass = variant === 'primary' ? 'shadow-glow-cyan' : 'shadow-glow-purple'

  return (
    <button
      onClick={onClick}
      className="relative font-mono text-xs uppercase tracking-[0.08em] px-8 py-3 rounded transition-all duration-200"
      style={{
        backgroundColor: copied ? 'rgba(39, 202, 64, 0.1)' : 'transparent',
        border: `1px solid ${copied ? '#27CA40' : borderColor}`,
        color: copied ? '#27CA40' : borderColor,
        boxShadow: 'none',
      }}
      onMouseEnter={(e) => {
        if (!copied) {
          e.currentTarget.style.backgroundColor = variant === 'primary' ? 'rgba(0, 212, 255, 0.08)' : 'rgba(123, 97, 255, 0.08)'
          e.currentTarget.style.boxShadow = glowClass.replace('shadow-', '0 0 20px rgba(') + ', 0.4), 0 0 60px rgba(' + (variant === 'primary' ? '0, 212, 255' : '123, 97, 255') + ', 0.15)'
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = copied ? 'rgba(39, 202, 64, 0.1)' : 'transparent'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {copied ? 'Copied \u2713' : label}
    </button>
  )
}

function CopyAllButton() {
  const [copied, setCopied] = useState(false)

  const handleCopyAll = useCallback(async () => {
    const text = `姓名 Name: 蔡宇 Cai Yu (\u8521\u5B87)
角色 Role: AI应用开发工程师
Phone: 15821415582
Email: 840870028@qq.com
Location: Shanghai, China`
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }, [])

  return (
    <button
      onClick={handleCopyAll}
      className="relative font-mono text-xs uppercase tracking-[0.08em] px-8 py-3 rounded transition-all duration-200"
      style={{
        backgroundColor: copied ? 'rgba(39, 202, 64, 0.1)' : 'transparent',
        border: `1px solid ${copied ? '#27CA40' : 'transparent'}`,
        color: copied ? '#27CA40' : '#8B95A5',
      }}
      onMouseEnter={(e) => {
        if (!copied) {
          e.currentTarget.style.color = '#E8ECF1'
          e.currentTarget.style.borderBottom = '1px solid #00D4FF'
        }
      }}
      onMouseLeave={(e) => {
        if (!copied) {
          e.currentTarget.style.color = '#8B95A5'
          e.currentTarget.style.borderBottom = '1px solid transparent'
        }
      }}
    >
      {copied ? 'Copied \u2713' : 'Copy All'}
    </button>
  )
}
