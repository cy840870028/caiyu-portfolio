import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useTypingSequence } from './useTyping'
import { useNavigate } from 'react-router-dom'

const DIRECTORY_LINES = [
  'drwxr-xr-x  cy  staff  ./',
  'drwxr-xr-x  cy  staff  ../',
  '-rw-r--r--  cy  staff  GitHub        -> [external link]',
  '-rw-r--r--  cy  staff  Main_Terminal -> [/]',
  '-rw-r--r--  cy  staff  Skill_Matrix  -> [/skills]',
  '-rw-r--r--  cy  staff  Mission_Archive -> [/projects]',
]

export default function SocialLinks() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const navigate = useNavigate()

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

  const { displayedLines, done } = useTypingSequence(DIRECTORY_LINES, {
    speed: 15,
    lineDelay: 100,
    enabled: isVisible,
  })

  const handleLinkClick = (name: string) => {
    if (name === 'GitHub') {
      window.open('https://github.com', '_blank', 'noopener,noreferrer')
    } else if (name === 'Main_Terminal') {
      navigate('/')
    } else if (name === 'Skill_Matrix') {
      navigate('/skills')
    } else if (name === 'Mission_Archive') {
      navigate('/projects')
    }
  }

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
      <div className="max-w-[800px] mx-auto">
        {/* Directory listing header */}
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF]">
              ls -la /links/
            </span>
          </motion.div>
        )}

        {/* Terminal-style listing */}
        <div className="font-mono text-sm leading-7" style={{ color: '#8B95A5' }}>
          {displayedLines.map((line, i) => {
            const isLink = line.includes('GitHub') || line.includes('Main_Terminal') || line.includes('Skill_Matrix') || line.includes('Mission_Archive')

            if (!isLink) {
              return (
                <div key={i} className="whitespace-pre" style={{ color: '#4A5568' }}>
                  {line}
                </div>
              )
            }

            const linkName = line.includes('GitHub')
              ? 'GitHub'
              : line.includes('Main_Terminal')
                ? 'Main_Terminal'
                : line.includes('Skill_Matrix')
                  ? 'Skill_Matrix'
                  : 'Mission_Archive'

            const beforeName = line.split(linkName)[0]
            const afterName = line.split(linkName)[1] || ''

            return (
              <div key={i} className="whitespace-pre">
                <span style={{ color: '#4A5568' }}>{beforeName}</span>
                <button
                  onClick={() => handleLinkClick(linkName)}
                  className="font-mono text-sm transition-all duration-200 hover:underline"
                  style={{
                    color: '#00D4FF',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.textShadow = '0 0 10px rgba(0, 212, 255, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.textShadow = 'none'
                  }}
                >
                  {linkName}
                </button>
                <span style={{ color: '#4A5568' }}>{afterName}</span>
              </div>
            )
          })}
        </div>

        {/* Response time note */}
        {done && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 text-center font-mono text-xs tracking-[0.08em]"
            style={{ color: '#4A5568' }}
          >
            <span className="text-[#00D4FF]">[</span>
            {' Typical response time: < 24 hours // Preferred contact: Email '}
            <span className="text-[#00D4FF]">]</span>
          </motion.div>
        )}
      </div>
    </section>
  )
}
