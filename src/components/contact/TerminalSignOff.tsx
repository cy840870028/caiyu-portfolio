import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useTypingSequence } from './useTyping'

const SIGN_OFF_LINES = [
  'Session complete.',
  'Thank you for accessing the terminal.',
  '',
  '// 传输结束 END OF TRANSMISSION',
]

export default function TerminalSignOff() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const { displayedLines, done } = useTypingSequence(SIGN_OFF_LINES, {
    speed: 25,
    lineDelay: 200,
    enabled: isVisible,
  })

  return (
    <section
      ref={sectionRef}
      className="relative px-6 lg:px-12"
      style={{
        paddingTop: '4rem',
        paddingBottom: '4rem',
        backgroundColor: '#080A14',
      }}
    >
      <div className="max-w-[900px] mx-auto text-center">
        {/* Sign-off text */}
        <div
          className="font-mono text-sm leading-7 mb-8"
          style={{ color: '#4A5568' }}
        >
          {displayedLines.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {line.startsWith('//') ? (
                <span style={{ color: '#00D4FF', opacity: 0.7 }}>{line}</span>
              ) : (
                <>&gt; {line}</>
              )}
            </div>
          ))}

          {/* Blinking cursor */}
          {done && (
            <div className="flex items-center justify-center gap-1 mt-4">
              <span className="text-[#00D4FF]">&gt;</span>
              <span className="text-[#E8ECF1]">_</span>
              <span
                className="inline-block w-[8px] h-[18px] ml-0.5"
                style={{
                  backgroundColor: '#00D4FF',
                  animation: 'cursor-blink 530ms steps(1) infinite',
                }}
              />
            </div>
          )}
        </div>

        {/* Decorative rainbow divider */}
        {done && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="mx-auto h-[1px] gradient-rainbow"
            style={{ width: '400px', maxWidth: '80vw' }}
          />
        )}
      </div>
    </section>
  )
}
