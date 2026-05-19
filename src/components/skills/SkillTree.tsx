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
    title: 'ENGINEERING CORE',
    level: 'LV.5/5',
    accentColor: '#00D4FF',
    icon: Code2,
    skills: [
      { name: 'Python', description: 'Advanced. Primary language for all development.', level: 80, levelBar: '████░ 80%' },
      { name: 'FastAPI', description: 'Expert. High-performance async API framework.', level: 95, levelBar: '█████ 95%' },
      { name: 'RESTful API', description: 'Expert. API design, documentation, versioning.', level: 90, levelBar: '█████ 90%' },
      { name: 'Git', description: 'Advanced. Branching strategies, CI/CD workflows.', level: 85, levelBar: '████░ 85%' },
      { name: 'Docker', description: 'Advanced. Containerization, multi-stage builds.', level: 80, levelBar: '████░ 80%' },
      { name: 'pytest', description: 'Advanced. Test-driven development, fixtures.', level: 82, levelBar: '████░ 82%' },
    ],
  },
  {
    title: 'LLM APPLICATION',
    level: 'LV.5/5',
    accentColor: '#7B61FF',
    icon: Brain,
    skills: [
      { name: 'LangChain', description: 'Expert. Chain composition, tool integration, memory.', level: 92, levelBar: '█████ 92%' },
      { name: 'LangGraph', description: 'Advanced. State machines, conditional routing.', level: 90, levelBar: '█████ 90%' },
      { name: 'LlamaIndex', description: 'Advanced. Indexing strategies, query engines.', level: 85, levelBar: '████░ 85%' },
      { name: 'RAG', description: 'Expert. Retrieval-Augmented Generation pipelines.', level: 93, levelBar: '█████ 93%' },
      { name: 'GraphRAG', description: 'Advanced. Graph-based RAG for complex queries.', level: 80, levelBar: '████░ 80%' },
      { name: 'Prompt Engineering', description: 'Expert. System prompts, few-shot, CoT.', level: 94, levelBar: '█████ 94%' },
    ],
  },
  {
    title: 'KNOWLEDGE SYSTEMS',
    level: 'LV.4/5',
    accentColor: '#FF3CAC',
    icon: Database,
    skills: [
      { name: 'Embeddings', description: 'Advanced. Semantic embeddings, similarity search.', level: 88, levelBar: '█████ 88%' },
      { name: 'Vector Search', description: 'Advanced. ANN, similarity metrics, indexing.', level: 87, levelBar: '█████ 87%' },
      { name: 'PostgreSQL', description: 'Advanced. Complex queries, performance tuning.', level: 85, levelBar: '████░ 85%' },
      { name: 'pgvector', description: 'Advanced. Vector extension, indexing strategies.', level: 82, levelBar: '████░ 82%' },
      { name: 'Neo4j', description: 'Proficient. Graph modeling, Cypher queries.', level: 75, levelBar: '███░░ 75%' },
      { name: 'Multi-KB Isolation', description: 'Advanced. Tenant isolation, access control.', level: 80, levelBar: '████░ 80%' },
    ],
  },
  {
    title: 'DEEP LEARNING',
    level: 'LV.4/5',
    accentColor: '#FFD700',
    icon: Cpu,
    skills: [
      { name: 'PyTorch', description: 'Advanced. Custom models, training loops, deployment.', level: 88, levelBar: '█████ 88%' },
      { name: 'CNN/ResNet', description: 'Advanced. Image classification architectures.', level: 85, levelBar: '█████ 85%' },
      { name: 'YOLOv8', description: 'Proficient. Real-time object detection, fine-tuning.', level: 78, levelBar: '████░ 78%' },
      { name: 'LoRA/SFT', description: 'Proficient. Parameter-efficient fine-tuning.', level: 72, levelBar: '███░░ 72%' },
      { name: 'Ollama/vLLM', description: 'Advanced. Local inference, model serving.', level: 80, levelBar: '████░ 80%' },
      { name: 'HuggingFace', description: 'Advanced. Transformers, pipelines, model hub.', level: 85, levelBar: '█████ 85%' },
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
            SKILL TREE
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
            Interactive skill classification system. Click nodes to inspect.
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
