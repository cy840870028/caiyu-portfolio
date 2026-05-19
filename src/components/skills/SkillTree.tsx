import { Code2, Brain, Database, Cpu } from 'lucide-react'
import SkillBranch from './SkillBranch'
import type { SkillItem } from './SkillBranch'

const branches: {
  title: string
  level: string
  accentColor: string
  icon: typeof Code2
  skills: SkillItem[]
}[] = [
  {
    title: '工程核心 ENGINEERING',
    level: 'LV.5/5',
    accentColor: '#00D4FF',
    icon: Code2,
    skills: [
      { name: 'Python', description: '高级. 所有开发的主要语言。Advanced.', level: 80, levelBar: '████░ 80%' },
      { name: 'FastAPI', description: '专家. 高性能异步API框架。Expert.', level: 95, levelBar: '█████ 95%' },
      { name: 'RESTful API', description: '专家. API设计、文档、版本控制。Expert.', level: 90, levelBar: '█████ 90%' },
      { name: 'Git', description: '高级. 分支策略、CI/CD工作流。Advanced.', level: 85, levelBar: '████░ 85%' },
      { name: 'Docker', description: '高级. 容器化、多阶段构建。Advanced.', level: 80, levelBar: '████░ 80%' },
      { name: 'pytest', description: '高级. 测试驱动开发。Advanced.', level: 82, levelBar: '████░ 82%' },
    ],
  },
  {
    title: 'LLM 应用',
    level: 'LV.5/5',
    accentColor: '#7B61FF',
    icon: Brain,
    skills: [
      { name: 'LangChain', description: '专家. 链式组合、工具集成、记忆。Expert.', level: 92, levelBar: '█████ 92%' },
      { name: 'LangGraph', description: '高级. 状态机、条件路由。Advanced.', level: 90, levelBar: '█████ 90%' },
      { name: 'LlamaIndex', description: '高级. 索引策略、查询引擎。Advanced.', level: 85, levelBar: '████░ 85%' },
      { name: 'RAG', description: '专家. 检索增强生成流水线。Expert.', level: 93, levelBar: '█████ 93%' },
      { name: 'GraphRAG', description: '高级. 基于图谱的RAG复杂查询。Advanced.', level: 80, levelBar: '████░ 80%' },
      { name: 'Prompt 工程 Engineering', description: '专家. 系统提示、少样本、思维链。Expert.', level: 94, levelBar: '█████ 94%' },
    ],
  },
  {
    title: '知识系统 KNOWLEDGE',
    level: 'LV.4/5',
    accentColor: '#FF3CAC',
    icon: Database,
    skills: [
      { name: '嵌入 Embeddings', description: '高级. 语义嵌入、相似度搜索。Advanced.', level: 88, levelBar: '█████ 88%' },
      { name: '向量检索 Vector Search', description: '高级. 近似最近邻、相似度度量、索引。Advanced.', level: 87, levelBar: '█████ 87%' },
      { name: 'PostgreSQL', description: '高级. 复杂查询、性能调优。Advanced.', level: 85, levelBar: '████░ 85%' },
      { name: 'pgvector', description: '高级. 向量扩展、索引策略。Advanced.', level: 82, levelBar: '████░ 82%' },
      { name: 'Neo4j', description: '熟练. 图谱建模、Cypher查询。Proficient.', level: 75, levelBar: '███░░ 75%' },
      { name: '多知识库隔离 Multi-KB Isolation', description: '高级. 租户隔离、访问控制。Advanced.', level: 80, levelBar: '████░ 80%' },
    ],
  },
  {
    title: '深度学习 DEEP LEARNING',
    level: 'LV.4/5',
    accentColor: '#FFD700',
    icon: Cpu,
    skills: [
      { name: 'PyTorch', description: '高级. 自定义模型、训练循环、部署。Advanced.', level: 88, levelBar: '█████ 88%' },
      { name: 'CNN/ResNet', description: '高级. 图像分类架构。Advanced.', level: 85, levelBar: '█████ 85%' },
      { name: 'YOLOv8', description: '熟练. 实时目标检测、微调。Proficient.', level: 78, levelBar: '████░ 78%' },
      { name: 'LoRA/SFT微调 LoRA/SFT', description: '熟练. 参数高效微调。Proficient.', level: 72, levelBar: '███░░ 72%' },
      { name: 'Ollama/vLLM', description: '高级. 本地推理、模型服务。Advanced.', level: 80, levelBar: '████░ 80%' },
      { name: 'HuggingFace', description: '高级. Transformers、流水线、模型中心。Advanced.', level: 85, levelBar: '█████ 85%' },
    ],
  },
]

export default function SkillTree() {
  return (
    <section
      className="relative w-full"
      style={{ padding: '6rem 1.5rem' }}
    >
      <div className="max-w-[1200px] mx-auto">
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
            // 02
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
            技能树 SKILL TREE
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
            交互式技能分类系统，点击节点查看详情。Click nodes to inspect.
          </p>
          <div className="gradient-rainbow mx-auto" style={{ width: '60px', height: '1px' }} />
        </div>

        {/* Branch background pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            backgroundImage: 'url(/skill-tree-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0,
          }}
        />

        {/* Skill Branches */}
        <div
          className="relative flex flex-col md:flex-row gap-8 md:gap-6"
          style={{ zIndex: 1 }}
        >
          {branches.map((branch, i) => (
            <SkillBranch
              key={branch.title}
              title={branch.title}
              level={branch.level}
              accentColor={branch.accentColor}
              icon={branch.icon}
              skills={branch.skills}
              branchIndex={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
