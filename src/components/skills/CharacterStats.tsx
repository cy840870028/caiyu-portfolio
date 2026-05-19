import { useRef } from 'react'
import HexStatCard from './HexStatCard'

const stats = [
  { value: '18', label: '等级 LEVEL' },
  { value: 'S', label: '智力 INTELLIGENCE' },
  { value: 'A+', label: '技术 TECHNICAL' },
  { value: 'A', label: 'LLM掌握 LLM MASTERY' },
  { value: 'B+', label: '深度学习 DEEP LEARNING' },
  { value: 'A', label: '系统设计 SYSTEM DESIGN' },
]

export default function CharacterStats() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{
        padding: '6rem 1.5rem',
      }}
    >
      <div className="max-w-[1000px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className="font-mono uppercase gradient-text"
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.08em',
              lineHeight: 1.5,
            }}
          >
            // 01
          </span>
          <h2
            className="font-display uppercase mt-3 mb-4"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
              fontWeight: 400,
              letterSpacing: '0.04em',
              lineHeight: 1.2,
              color: '#E8ECF1',
            }}
          >
            角色属性 CHARACTER STATS
          </h2>
          <div className="gradient-rainbow mx-auto" style={{ width: '80px', height: '1px' }} />
        </div>

        {/* Hex Stat Grid */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <HexStatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
