import { memo } from 'react'
import { motion } from 'framer-motion'

interface HexStatCardProps {
  value: string
  label: string
  delay?: number
}

const HexStatCard = memo(function HexStatCard({ value, label, delay = 0 }: HexStatCardProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center"
      style={{ opacity: 0, scale: 0 }}
      initial={{ opacity: 0, scale: 0, rotate: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 15,
        delay,
      }}
    >
      <motion.div
        className="flex flex-col items-center justify-center cursor-default"
        style={{
          width: '120px',
          height: '140px',
          background: '#0D1117',
          border: '1px solid rgba(0, 212, 255, 0.1)',
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          padding: '1rem',
        }}
        whileHover={{
          borderColor: 'rgba(0, 212, 255, 0.4)',
          boxShadow: '0 0 20px rgba(0, 212, 255, 0.4), 0 0 60px rgba(0, 212, 255, 0.15)',
        }}
        transition={{ duration: 0.3 }}
      >
        <span
          className="font-display gradient-text"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
            fontWeight: 400,
            letterSpacing: '0.04em',
          }}
        >
          {value}
        </span>
        <span
          className="font-mono uppercase mt-1"
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            color: '#8B95A5',
            lineHeight: 1.5,
          }}
        >
          {label}
        </span>
      </motion.div>
    </motion.div>
  )
})

export default HexStatCard
