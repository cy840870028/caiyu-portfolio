import { memo } from 'react'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import SkillNode from './SkillNode'

export interface SkillItem {
  name: string
  description: string
  level: number
  levelBar: string
}

interface SkillBranchProps {
  title: string
  level: string
  accentColor: string
  icon: LucideIcon
  skills: SkillItem[]
  branchIndex: number
}

const SkillBranch = memo(function SkillBranch({
  title,
  level,
  accentColor,
  icon: Icon,
  skills,
  branchIndex,
}: SkillBranchProps) {
  return (
    <motion.div
      className="flex flex-col gap-4"
      style={{ minWidth: '240px', flex: 1 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: branchIndex * 0.15,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
    >
      {/* Branch Header */}
      <div className="flex flex-col items-center text-center pb-4">
        {/* Accent top line */}
        <div
          className="w-full mb-4"
          style={{
            height: '2px',
            background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          }}
        />

        <Icon size={24} style={{ color: accentColor }} />

        <h3
          className="font-body mt-2 font-semibold"
          style={{
            fontSize: '1.25rem',
            letterSpacing: '0.02em',
            lineHeight: 1.4,
            color: '#E8ECF1',
          }}
        >
          {title}
        </h3>

        <span
          className="font-mono mt-1"
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            color: accentColor,
            lineHeight: 1.5,
          }}
        >
          {level}
        </span>
      </div>

      {/* Connecting line */}
      <div className="flex justify-center">
        <div
          style={{
            width: '2px',
            height: '20px',
            background: `linear-gradient(to bottom, ${accentColor}30, ${accentColor}10)`,
          }}
        />
      </div>

      {/* Skill Nodes */}
      <div className="flex flex-col gap-3">
        {skills.map((skill, i) => (
          <SkillNode
            key={skill.name}
            name={skill.name}
            description={skill.description}
            level={skill.level}
            levelBar={skill.levelBar}
            accentColor={accentColor}
            index={i}
          />
        ))}
      </div>
    </motion.div>
  )
})

export default SkillBranch
