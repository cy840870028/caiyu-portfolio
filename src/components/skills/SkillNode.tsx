import { useState, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface SkillNodeProps {
  name: string
  description: string
  level: number
  levelBar: string
  accentColor: string
  index: number
}

const SkillNode = memo(function SkillNode({
  name,
  description,
  level,
  levelBar,
  accentColor,
  index,
}: SkillNodeProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
    >
      <motion.div
        className="cursor-pointer select-none"
        style={{
          background: expanded ? '#131820' : '#0D1117',
          borderLeft: `3px solid ${accentColor}`,
          borderRadius: '0 8px 8px 0',
          padding: '1rem 1.25rem',
          transition: 'background 0.3s ease',
        }}
        onClick={() => setExpanded(!expanded)}
        whileHover={{
          backgroundColor: '#131820',
        }}
        whileTap={{ scale: 0.99 }}
      >
        {/* Name row */}
        <div className="flex items-center justify-between gap-3">
          <span
            className="font-body font-semibold"
            style={{
              fontSize: '0.875rem',
              letterSpacing: '0.02em',
              lineHeight: 1.6,
              color: '#E8ECF1',
            }}
          >
            {name}
          </span>
          <span
            className="font-mono shrink-0"
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.08em',
              color: accentColor,
            }}
          >
            {level}%
          </span>
        </div>

        {/* Level bar */}
        <div
          className="mt-2 w-full"
          style={{
            height: '6px',
            background: '#0A0E1A',
            borderRadius: '3px',
            overflow: 'hidden',
          }}
        >
          <motion.div
            className="h-full"
            style={{
              background: accentColor,
              borderRadius: '3px',
            }}
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              delay: index * 0.08 + 0.3,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            }}
          />
        </div>

        {/* ASCII bar visual */}
        <div
          className="font-mono mt-1"
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            color: '#4A5568',
            lineHeight: 1.5,
          }}
        >
          {levelBar}
        </div>

        {/* Expanded description */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
              }}
              className="overflow-hidden"
            >
              <p
                className="font-mono pt-3 mt-2"
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.08em',
                  lineHeight: 1.5,
                  color: '#8B95A5',
                  borderTop: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                {description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
})

export default SkillNode
