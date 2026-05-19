import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const courses = [
  { name: '数据结构', en: 'DATA STRUCTURES', code: 'CS-201', color: '#00D4FF' },
  { name: '操作系统', en: 'OPERATING SYSTEMS', code: 'CS-202', color: '#7B61FF' },
  { name: '计算机网络', en: 'COMPUTER NETWORKS', code: 'CS-203', color: '#FF3CAC' },
  { name: '机器学习', en: 'MACHINE LEARNING', code: 'AI-301', color: '#FFD700' },
  { name: '深度学习', en: '深度学习 DEEP LEARNING', code: 'AI-302', color: '#00D4FF' },
]

export default function KnowledgeBase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const eduRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const edu = eduRef.current
    const grid = gridRef.current
    if (!section || !edu || !grid) return

    const ctx = gsap.context(() => {
      // Education entry - fade up
      gsap.fromTo(
        edu,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: edu,
            start: 'top 85%',
            once: true,
          },
        }
      )

      // Course cards - stagger fade scale
      const cards = grid.querySelectorAll('.course-card')
      gsap.fromTo(
        cards,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.12,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true,
          },
        }
      )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ padding: '6rem 1.5rem' }}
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
            // 04
          </span>
          <h2
            className="font-display uppercase mt-3 mb-2"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
              fontWeight: 400,
              letterSpacing: '0.04em',
              lineHeight: 1.2,
              color: '#E8ECF1',
            }}
          >
            知识库 KNOWLEDGE BASE
          </h2>
          <p
            className="font-body mb-4"
            style={{
              fontSize: '0.875rem',
              letterSpacing: '0.02em',
              lineHeight: 1.6,
              color: '#8B95A5',
            }}
          >
            Formal education and academic training records
          </p>
          <div className="gradient-rainbow mx-auto" style={{ width: '60px', height: '1px' }} />
        </div>

        {/* Education Entry */}
        <div
          ref={eduRef}
          className="mb-12"
          style={{ opacity: 0 }}
        >
          <div
            className="gradient-card"
            style={{
              borderRadius: '12px',
              border: '1px solid rgba(0, 212, 255, 0.06)',
              padding: '2rem',
              boxShadow: '0 4px 24px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 212, 255, 0.1)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top accent line */}
            <div
              className="gradient-accent"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '2px',
              }}
            />

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <h3
                  className="font-body font-bold"
                  style={{
                    fontSize: '1.75rem',
                    letterSpacing: '0.01em',
                    lineHeight: 1.3,
                    color: '#E8ECF1',
                  }}
                >
                  上海第二工业大学
                </h3>
                <p
                  className="font-body mt-2"
                  style={{
                    fontSize: '1rem',
                    letterSpacing: '0.01em',
                    lineHeight: 1.7,
                    color: '#00D4FF',
                  }}
                >
                  智能科学与技术 // Intelligence Science and Technology
                </p>
                <p
                  className="font-body mt-1"
                  style={{
                    fontSize: '1rem',
                    letterSpacing: '0.01em',
                    lineHeight: 1.7,
                    color: '#8B95A5',
                  }}
                >
                  本科 // Bachelor&apos;s Degree
                </p>
                <p
                  className="font-mono mt-2"
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.08em',
                    lineHeight: 1.5,
                    color: '#4A5568',
                  }}
                >
                  2024/09 — 至今 // Present
                </p>
              </div>

              {/* Status badge */}
              <div
                className="shrink-0 self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(39, 202, 64, 0.1)',
                  border: '1px solid rgba(39, 202, 64, 0.3)',
                }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full"
                  style={{
                    background: '#27CA40',
                    boxShadow: '0 0 8px rgba(39, 202, 64, 0.6)',
                  }}
                />
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.08em',
                    lineHeight: 1.5,
                    color: '#27CA40',
                  }}
                >
                  ENROLLED
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 核心课程 Core Curriculum Grid */}
        <div>
          <h4
            className="font-body font-semibold mb-6"
            style={{
              fontSize: '1.25rem',
              letterSpacing: '0.02em',
              lineHeight: 1.4,
              color: '#E8ECF1',
            }}
          >
            核心课程 Core Curriculum
          </h4>

          <div
            ref={gridRef}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {courses.map((course) => (
              <div
                key={course.code}
                className="course-card"
                style={{
                  background: '#0A0E1A',
                  borderRadius: '8px',
                  border: '1px solid rgba(0, 212, 255, 0.06)',
                  padding: '1rem 1.25rem',
                  opacity: 0,
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: course.color }}
                  />
                  <span
                    className="font-body font-medium"
                    style={{
                      fontSize: '0.875rem',
                      letterSpacing: '0.02em',
                      lineHeight: 1.6,
                      color: '#E8ECF1',
                    }}
                  >
                    {course.name}
                  </span>
                </div>
                <span
                  className="block font-mono"
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.08em',
                    lineHeight: 1.5,
                    color: '#4A5568',
                  }}
                >
                  {course.en}
                </span>
                <span
                  className="block font-mono mt-1"
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.08em',
                    lineHeight: 1.5,
                    color: course.color,
                    opacity: 0.7,
                  }}
                >
                  {course.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
