import { useState, useCallback } from 'react'
import { useTypingSequence } from './useTyping'
import { ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'

const BOOT_LINES = [
  'CAI_YU_TERMINAL v3.1.0',
  'Copyright (c) 2025 Cai Yu Systems',
  '',
  'Initializing contact module...',
  'Loading encryption keys... [OK]',
  'Establishing secure channel... [OK]',
  '',
  '============================================',
  ' CONTACT PROTOCOL \u2014 SECURE CHANNEL OPEN',
  '============================================',
  '',
  'Welcome, visitor. You have accessed the',
  'secure communication channel for Operative',
  'Cai Yu (ID: CY-2024-0912).',
  '',
  'This terminal provides direct contact',
  'information and secure messaging options.',
  '',
  "Type \u2018help\u2019 for available commands, or",
  'scroll to view all contact channels.',
]

interface TerminalBootProps {
  onBootComplete?: () => void
  onCommand?: (cmd: string) => void
}

export default function TerminalBoot({ onBootComplete, onCommand }: TerminalBootProps) {
  const [bootComplete, setBootComplete] = useState(false)

  const handleComplete = useCallback(() => {
    setBootComplete(true)
    onBootComplete?.()
  }, [onBootComplete])

  const { displayedLines } = useTypingSequence(BOOT_LINES, {
    speed: 15,
    lineDelay: 200,
    onComplete: handleComplete,
    enabled: true,
  })

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const value = e.currentTarget.value.trim().toLowerCase()
      if (value) {
        onCommand?.(value)
        e.currentTarget.value = ''
      }
    }
  }

  return (
    <section
      className="relative flex flex-col justify-center px-6 lg:px-12 pt-[72px]"
      style={{
        minHeight: '100dvh',
        backgroundColor: '#080A14',
      }}
    >
      <div className="max-w-[900px] w-full mx-auto" style={{ marginTop: '-5vh' }}>
        {/* Boot sequence lines */}
        <div className="font-mono text-sm leading-7" style={{ color: '#8B95A5' }}>
          {displayedLines.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {i === 0 ? (
                <span className="text-[#00D4FF]">&gt; {line}</span>
              ) : (
                <>&gt; {line}</>
              )}
            </div>
          ))}

          {/* Blinking cursor prompt */}
          {bootComplete && (
            <div className="flex items-center gap-1 mt-2">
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

        {/* Available commands hint */}
        {bootComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 font-mono text-xs tracking-[0.08em]"
            style={{ color: '#4A5568', lineHeight: 1.8 }}
          >
            <div>Available commands:</div>
            <div className="ml-4">
              <span className="text-[#00D4FF]">help</span>
              <span className="ml-4">{'\u2014'} Show all available commands</span>
            </div>
            <div className="ml-4">
              <span className="text-[#00D4FF]">contact</span>
              <span className="ml-4">{'\u2014'} Display contact information</span>
            </div>
            <div className="ml-4">
              <span className="text-[#00D4FF]">copy</span>
              <span className="ml-4">{'\u2014'} Copy contact details to clipboard</span>
            </div>
            <div className="ml-4">
              <span className="text-[#00D4FF]">about</span>
              <span className="ml-4">{'\u2014'} Show operative profile</span>
            </div>
            <div className="ml-4">
              <span className="text-[#00D4FF]">clear</span>
              <span className="ml-4">{'\u2014'} Clear terminal</span>
            </div>

            {/* Hidden input for capturing keystrokes */}
            <input
              type="text"
              className="absolute opacity-0 w-0 h-0"
              autoFocus
              onKeyDown={handleKeyDown}
              aria-label="Terminal command input"
            />
          </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      {bootComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#4A5568' }}>
            Press [ENTER] or scroll to continue
          </span>
          <ChevronDown
            size={20}
            className="animate-float"
            style={{ color: '#4A5568' }}
          />
        </motion.div>
      )}
    </section>
  )
}
