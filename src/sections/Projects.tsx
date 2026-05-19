import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Project {
  code: string
  title: string
  brief: string
  status: string
  date: string
  image: string
  objective: string
  architecture: string[]
  results: string[]
  modelLayer?: string
  engineering?: string
  frontend?: string
}

const projects: Project[] = [
  {
    code: '任务-01 MISSION-01',
    title: '二次元IP设定一致性审核与问答系统',
    brief: '面向小说、游戏、动漫IP内容团队的剧情一致性审核系统，基于LangGraph + RAG构建',
    status: 'COMPLETED',
    date: '2026.05 — 2026.06',
    image: '/project-audit-visual.png',
    objective: '为动漫、游戏IP内容团队提供剧情设定一致性审核和智能问答服务，确保跨媒体内容的世界观一致性。',
    architecture: ['LangGraph', 'RAG', 'FastAPI', 'PostgreSQL', 'pgvector'],
    results: [
      '支持剧情一致性审核与设定问答',
      '引用来源追踪与Markdown报告导出',
      '结构化审核流程替代人工经验判断',
    ],
  },
  {
    code: '任务-02 MISSION-02',
    title: 'B站VTuber实时互动与控场Agent',
    brief: 'VTuber直播间弹幕互动、点歌队列、OBS控场和高风险发言拦截Agent',
    status: 'COMPLETED',
    date: '2026.04 — 2026.05',
    image: '/project-vtuber-visual.png',
    objective: '为VTuber提供全方位直播辅助Agent，实现弹幕自动回复、点歌管理、场景切换和风险内容拦截。',
    architecture: ['FastAPI', 'LangGraph', 'SQLite', 'OBS Integration', 'TTS'],
    results: [
      '弹幕输入→风控→意图识别→LLM回复全链路',
      '点歌服务、OBS控场、TTS播报集成',
      'Prompt Injection拦截与Web演示台',
    ],
  },
  {
    code: '任务-03 MISSION-03',
    title: '电商商品智能分类上架系统',
    brief: '基于ResNet18的45类商品图像分类系统，端到端推理延迟<1秒',
    status: 'COMPLETED',
    date: '2026.03 — 2026.04',
    image: '/project-ecommerce-visual.png',
    modelLayer: '基于PyTorch与ResNet18架构，45类商品识别，测试集准确率85%+',
    engineering: 'FastAPI高并发异步服务，RGBA预处理，端到端推理<1s',
    frontend: '拖拽上传、AI置信度展示、表单自动填充',
    objective: '为电商平台提供自动化商品图像分类和上架信息填充服务，大幅降低人工分类成本。',
    architecture: ['PyTorch', 'ResNet18', 'FastAPI', '图像分类 Image Classification'],
    results: [
      '45类商品识别准确率85%+',
      '端到端推理延迟<1秒',
      '拖拽上传、置信度展示、表单自动填充',
    ],
  },
]

const statusColor = '#7B61FF'

function ProjectCard({
  project,
  index,
  visible,
}: {
  project: Project
  index: number
  visible: boolean
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      layout
      initial={false}
      className="rounded-xl gradient-card overflow-hidden cursor-pointer transition-all duration-300"
      style={{
        border: '1px solid rgba(0, 212, 255, 0.06)',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 212, 255, 0.1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(60px)',
        transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s, box-shadow 0.3s ease, border-color 0.3s ease`,
      }}
      onMouseEnter={(e) => {
        if (!expanded) {
          e.currentTarget.style.boxShadow = '0 8px 40px rgba(0, 0, 0, 0.6), 0 0 2px rgba(0, 212, 255, 0.3)'
          e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.15)'
          e.currentTarget.style.transform = 'translateY(-4px)'
        }
      }}
      onMouseLeave={(e) => {
        if (!expanded) {
          e.currentTarget.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 212, 255, 0.1)'
          e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.06)'
          e.currentTarget.style.transform = 'translateY(0)'
        }
      }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Top accent */}
      <div className="w-full h-[2px] gradient-accent" />

      <div className="p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left side */}
          <div className="flex-1">
            <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF]">
              {project.code}
            </span>
            <h3 className="font-body text-[1.75rem] font-bold text-[#E8ECF1] mt-2 mb-3">
              {project.title}
            </h3>
            <p className="font-body text-sm text-[#8B95A5] leading-relaxed mb-4">
              {project.brief}
            </p>
            <div className="flex items-center gap-4">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs tracking-[0.08em]"
                style={{
                  color: statusColor,
                  backgroundColor: `${statusColor}15`,
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor }} />
                {project.status}
              </span>
              <span className="font-mono text-xs tracking-[0.08em] text-[#4A5568]">
                {project.date}
              </span>
            </div>
          </div>

          {/* Right side - visual */}
          <div className="lg:w-[40%] flex items-center justify-center relative">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto rounded-lg object-cover"
              style={{ maxHeight: 200 }}
            />
            <span
              className="absolute bottom-2 right-2 font-mono text-xs tracking-[0.08em] text-[#00D4FF] transition-all duration-200"
              style={{
                textDecoration: 'none',
              }}
            >
              查看详情 View Details &rarr;
            </span>
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="overflow-hidden"
            >
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(0, 212, 255, 0.1)' }}>
                {/* Objective */}
                <div className="mb-4">
                  <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF] uppercase">
                    Objective
                  </span>
                  <p className="font-body text-sm text-[#8B95A5] leading-relaxed mt-2">
                    {project.objective}
                  </p>
                </div>

                {/* Model Layer / 工程 Engineering / Frontend for project 3 */}
                {project.modelLayer && (
                  <div className="mb-4">
                    <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF] uppercase">
                      Model Layer
                    </span>
                    <p className="font-body text-sm text-[#8B95A5] leading-relaxed mt-2">
                      {project.modelLayer}
                    </p>
                  </div>
                )}
                {project.engineering && (
                  <div className="mb-4">
                    <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF] uppercase">
                      工程 Engineering
                    </span>
                    <p className="font-body text-sm text-[#8B95A5] leading-relaxed mt-2">
                      {project.engineering}
                    </p>
                  </div>
                )}
                {project.frontend && (
                  <div className="mb-4">
                    <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF] uppercase">
                      Frontend
                    </span>
                    <p className="font-body text-sm text-[#8B95A5] leading-relaxed mt-2">
                      {project.frontend}
                    </p>
                  </div>
                )}

                {/* Architecture Tags */}
                <div className="mb-4">
                  <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF] uppercase">
                    Architecture
                  </span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.architecture.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full font-mono text-xs tracking-[0.08em]"
                        style={{
                          backgroundColor: 'rgba(0, 212, 255, 0.1)',
                          color: '#00D4FF',
                          border: '1px solid rgba(0, 212, 255, 0.2)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div className="mb-4">
                  <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF] uppercase">
                    Mission Results
                  </span>
                  <ul className="mt-2 space-y-1">
                    {project.results.map((result, i) => (
                      <li key={i} className="font-body text-sm text-[#8B95A5] flex items-start gap-2">
                        <span className="text-[#00D4FF] mt-1">&bull;</span>
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 收起 Close button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setExpanded(false)
                  }}
                  className="mt-4 font-mono text-xs tracking-[0.08em] text-[#4A5568] hover:text-[#00D4FF] transition-colors duration-200"
                >
                  收起 Close &times;
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)
  const [cardsVisible, setCardsVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHeaderVisible(true)
            setTimeout(() => setCardsVisible(true), 200)
          }
        })
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative"
      style={{
        paddingTop: '8rem',
        paddingBottom: '8rem',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <span className="font-mono text-xs tracking-[0.08em] gradient-text">
            // 03
          </span>
          <h2
            className="font-display font-bold text-[#E8ECF1] mt-2 mb-4"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              letterSpacing: '0.02em',
              lineHeight: 1.15,
            }}
          >
            项目档案 MISSION ARCHIVE
          </h2>
          <div className="w-20 h-[1px] gradient-rainbow mb-10" />
        </div>

        {/* Project Cards */}
        <div className="flex flex-col gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.code} project={project} index={i} visible={cardsVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
