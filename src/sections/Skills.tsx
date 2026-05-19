import { useEffect, useRef, useState } from 'react'
import { Code2, Brain, Database, Cpu } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const skillCategories = [
  {
    icon: Code2,
    title: '工程核心 ENGINEERING',
    description: '基础软件工程能力 Foundational engineering capabilities',
    skills: ['Python', 'FastAPI', 'RESTful API', 'Git', 'Docker', 'pytest', '前端开发 Frontend'],
    accentColor: '#00D4FF',
  },
  {
    icon: Brain,
    title: 'LLM 应用',
    description: '大语言模型集成、编排与提示工程 LLM integration & prompt engineering',
    skills: ['LangChain', 'LangGraph', 'LlamaIndex', 'RAG', 'GraphRAG', 'Prompt 工程 Engineering', '多Agent编排 Multi-Agent'],
    accentColor: '#7B61FF',
  },
  {
    icon: Database,
    title: '知识系统 KNOWLEDGE',
    description: '向量数据库、嵌入与图谱检索 Vector DBs, embeddings & graph retrieval',
    skills: ['嵌入 Embeddings', '向量检索 Vector Search', 'PostgreSQL', 'pgvector', 'Neo4j', '文本分块 Text Chunking', '多知识库隔离 Multi-KB Isolation'],
    accentColor: '#FF3CAC',
  },
  {
    icon: Cpu,
    title: '深度学习 DEEP LEARNING',
    description: '神经网络架构、训练流水线与模型部署 Neural nets, training & deployment',
    skills: ['PyTorch', 'CNN', 'ResNet', 'YOLOv8', '图像分类 Image Classification', '目标检测 Object Detection', 'LoRA/SFT微调 LoRA/SFT'],
    accentColor: '#FFD700',
  },
]

const proficiencyData = [
  { label: '工程 Engineering', value: 85 },
  { label: 'LLM应用 LLM Apps', value: 90 },
  { label: '知识系统 Knowledge Systems', value: 88 },
  { label: '深度学习 Deep Learning', value: 82 },
  { label: '模型生态 模型生态 Model Ecosystem', value: 80 },
]

function SkillCard({
  category,
  index,
  visible,
}: {
  category: typeof skillCategories[0]
  index: number
  visible: boolean
}) {
  const Icon = category.icon

  return (
    <div
      className="rounded-xl gradient-card overflow-hidden group transition-all duration-300"
      style={{
        border: '1px solid rgba(0, 212, 255, 0.06)',
        padding: '2rem',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 212, 255, 0.1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'scale(1)' : 'scale(0.95)',
        transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s, box-shadow 0.3s ease, border-color 0.3s ease`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 8px 40px rgba(0, 0, 0, 0.6), 0 0 2px rgba(0, 212, 255, 0.3)'
        e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.15)'
        e.currentTarget.style.transform = 'translateY(-4px) scale(1.01)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 212, 255, 0.1)'
        e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.06)'
        e.currentTarget.style.transform = 'translateY(0) scale(1)'
      }}
    >
      {/* Top accent */}
      <div className="w-full h-[2px] gradient-accent mb-5 -mt-8 mx-[-2rem]" style={{ width: 'calc(100% + 4rem)' }} />

      <div className="flex items-center gap-3 mb-4">
        <Icon size={24} style={{ color: category.accentColor }} />
        <Tooltip>
          <TooltipTrigger asChild>
            <h3 className="font-body text-[1.75rem] font-bold text-[#E8ECF1] cursor-help">
              {category.title}
            </h3>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            className="max-w-[280px] font-mono text-xs tracking-[0.08em] p-3 rounded-lg"
            style={{
              backgroundColor: '#0A0E1A',
              border: '1px solid rgba(0, 212, 255, 0.15)',
              color: '#8B95A5',
            }}
          >
            {category.description}
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 rounded-full font-mono text-xs tracking-[0.08em] transition-all duration-200 cursor-default"
            style={{
              backgroundColor: '#0A0E1A',
              color: '#8B95A5',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 212, 255, 0.1)'
              e.currentTarget.style.color = '#00D4FF'
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.4), 0 0 60px rgba(0, 212, 255, 0.15)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#0A0E1A'
              e.currentTarget.style.color = '#8B95A5'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

function ProficiencyBar({
  label,
  value,
  index,
  visible,
}: {
  label: string
  value: number
  index: number
  visible: boolean
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-xs tracking-[0.08em] text-[#4A5568] w-[130px] shrink-0 text-right">
        {label}
      </span>
      <div
        className="flex-1 rounded overflow-hidden"
        style={{
          backgroundColor: '#0A0E1A',
          height: 8,
        }}
      >
        <div
          className="h-full rounded gradient-accent"
          style={{
            width: visible ? `${value}%` : '0%',
            transition: `width 1s ease-out ${index * 0.15}s`,
          }}
        />
      </div>
      <span className="font-mono text-xs tracking-[0.08em] text-[#00D4FF] w-[40px]">
        {value}%
      </span>
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)
  const [cardsVisible, setCardsVisible] = useState(false)
  const [barsVisible, setBarsVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHeaderVisible(true)
            setTimeout(() => setCardsVisible(true), 100)
            setTimeout(() => setBarsVisible(true), 600)
          }
        })
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <TooltipProvider delayDuration={100}>
      <section
        ref={sectionRef}
        id="skills"
        className="relative"
        style={{
          paddingTop: '8rem',
          paddingBottom: '8rem',
        }}
      >
        {/* Background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'url(/skill-tree-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.3,
            zIndex: 0,
          }}
        />

        <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12" style={{ zIndex: 1 }}>
          {/* Section Header */}
          <div
            style={{
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <span className="font-mono text-xs tracking-[0.08em] gradient-text">
              // 02
            </span>
            <h2
              className="font-display font-bold text-[#E8ECF1] mt-2 mb-4"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                letterSpacing: '0.02em',
                lineHeight: 1.15,
              }}
            >
              技能矩阵 CAPABILITY MATRIX
            </h2>
            <div className="w-20 h-[1px] gradient-rainbow mb-10" />
          </div>

          {/* Skill Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {skillCategories.map((cat, i) => (
              <SkillCard key={cat.title} category={cat} index={i} visible={cardsVisible} />
            ))}
          </div>

          {/* Proficiency Bars */}
          <div className="flex flex-col gap-4 mb-8">
            {proficiencyData.map((bar, i) => (
              <ProficiencyBar
                key={bar.label}
                label={bar.label}
                value={bar.value}
                index={i}
                visible={barsVisible}
              />
            ))}
          </div>

          {/* 模型生态 模型生态 Model Ecosystem Note */}
          <p className="text-center font-mono text-xs tracking-[0.08em] text-[#4A5568]">
            <span className="text-[#00D4FF]">[</span> 模型生态 模型生态 Model Ecosystem: OpenAI API | HuggingFace Transformers | Ollama | vLLM | LoRA/SFT微调 LoRA/SFT <span className="text-[#00D4FF]">]</span>
          </p>
        </div>
      </section>
    </TooltipProvider>
  )
}
