import { useRef, useEffect, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts'

gsap.registerPlugin(ScrollTrigger)

const data = [
  { subject: '工程 Engineering', value: 85, fullMark: 100 },
  { subject: 'LLM应用 LLM Apps', value: 92, fullMark: 100 },
  { subject: '知识系统 Knowledge Systems', value: 82, fullMark: 100 },
  { subject: '深度学习 Deep Learning', value: 80, fullMark: 100 },
  { subject: 'System Design', value: 88, fullMark: 100 },
  { subject: 'Research', value: 75, fullMark: 100 },
]

export default function RadarChartSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [animationProgress, setAnimationProgress] = useState(0)

  const handleEnter = useCallback(() => {
    const obj = { progress: 0 }
    gsap.to(obj, {
      progress: 1,
      duration: 1.5,
      ease: 'power3.out',
      onUpdate: () => {
        setAnimationProgress(obj.progress)
      },
    })
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      once: true,
      onEnter: handleEnter,
    })

    return () => {
      trigger.kill()
    }
  }, [handleEnter])

  const animatedData = data.map((d) => ({
    ...d,
    value: d.value * animationProgress,
  }))

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ padding: '6rem 1.5rem' }}
    >
      <div className="max-w-[800px] mx-auto">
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
            // 03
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
            熟练度雷达 PROFICIENCY RADAR
          </h2>
          <div className="gradient-rainbow mx-auto" style={{ width: '60px', height: '1px' }} />
        </div>

        {/* Radar Chart */}
        <div
          className="mx-auto"
          style={{
            width: '100%',
            maxWidth: '500px',
            aspectRatio: '1',
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart
              cx="50%"
              cy="50%"
              outerRadius="65%"
              data={animatedData}
            >
              <PolarGrid
                stroke="rgba(74, 85, 104, 0.2)"
                strokeWidth={1}
                radialLines={true}
              />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: '#8B95A5', fontSize: 11, fontFamily: '"JetBrains Mono", monospace' }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />
              <Radar
                dataKey="value"
                stroke="#00D4FF"
                strokeWidth={2}
                fill="url(#radarGradient)"
                fillOpacity={0.25}
                dot={false}
                activeDot={false}
              />
              <defs>
                <linearGradient id="radarGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00D4FF" />
                  <stop offset="50%" stopColor="#7B61FF" />
                  <stop offset="100%" stopColor="#FF3CAC" />
                </linearGradient>
              </defs>
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Value labels below chart */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {data.map((d) => (
            <div
              key={d.subject}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: '#0A0E1A',
                border: '1px solid rgba(0, 212, 255, 0.06)',
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: '#00D4FF',
                  boxShadow: '0 0 20px rgba(0, 212, 255, 0.4), 0 0 60px rgba(0, 212, 255, 0.15)',
                }}
              />
              <span
                className="font-mono"
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.08em',
                  color: '#8B95A5',
                  lineHeight: 1.5,
                }}
              >
                {d.subject}
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.08em',
                  color: '#00D4FF',
                  lineHeight: 1.5,
                }}
              >
                {Math.round(d.value * animationProgress)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
