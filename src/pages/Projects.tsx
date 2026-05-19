import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TerminalWindow from '@/components/projects/TerminalWindow';
import TypingText from '@/components/projects/TypingText';
import AnimatedCounter from '@/components/projects/AnimatedCounter';
import TechCard from '@/components/projects/TechCard';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────── Particle Field ─────────────────────── */
function ParticleField({ count = 40 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const dpr = window.devicePixelRatio || 1;
    let w = 0;
    let h = 0;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
    }[] = [];

    function resize() {
      w = canvas!.parentElement!.clientWidth;
      h = canvas!.parentElement!.clientHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = w + 'px';
      canvas!.style.height = h + 'px';
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: 1 + Math.random() * 2,
        });
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      // Draw particles
      for (const p of particles) {
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = 'rgba(0, 212, 255, 0.4)';
        ctx!.fill();
      }
      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.strokeStyle = `rgba(0, 212, 255, ${0.1 * (1 - dist / 120)})`;
            ctx!.lineWidth = 0.5;
            ctx!.stroke();
          }
        }
      }
      // Update positions
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      animId = requestAnimationFrame(draw);
    }

    resize();
    initParticles();
    draw();
    window.addEventListener('resize', () => {
      resize();
      initParticles();
    });

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}
    />
  );
}

/* ─────────────────────── Architecture ASCII Data ─────────────────────── */

const auditArch = `┌─────────────────────────────────────────────────────────┐
│                    CLIENT INTERFACE                      │
│         (Document Upload / Audit Query / Report)         │
└──────────────────────────┬──────────────────────────────┘
                           │
                  ┌────────▼────────┐
                  │   FastAPI API   │
                  │    Gateway      │
                  └────────┬────────┘
                           │
            ┌──────────────┼──────────────┐
            │              │              │
   ┌────────▼────┐  ┌─────▼──────┐  ┌────▼─────┐
   │  Document   │  │  Vector    │  │  Audit   │
   │   Upload    │  │  Search    │  │  Engine  │
   │   Service   │  │ (pgvector) │  │(LangGraph)│
   └──────┬──────┘  └─────┬──────┘  └────┬─────┘
          │               │              │
   ┌──────▼──────┐  ┌─────▼──────┐  ┌────▼──────────┐
   │ PostgreSQL  │  │  Neo4j    │  │  LLM Provider │
   │  (Documents)│  │ (GraphRAG)│  │ (OpenAI API)  │
   └─────────────┘  └───────────┘  └───────────────┘`;

const vtuberArch = `┌──────────────────────────────────────────────────────────┐
│                    WEB DASHBOARD                          │
│    (Chat Log / Song Queue / Scene Control / Stats)        │
└──────────────────────────┬───────────────────────────────┘
                           │
                  ┌────────▼────────┐
                  │   FastAPI API   │
                  │    Gateway      │
                  └────────┬────────┘
                           │
            ┌──────────────┼──────────────┐
            │              │              │
   ┌────────▼────┐  ┌─────▼──────┐  ┌────▼─────┐
┌──┤   Danmaku   │  │  Intent    │  │  Risk    │
│  │   Listener  │  │  Router    │  │  Control │
│  └──────┬──────┘  └─────┬──────┘  └────┬─────┘
│         │               │              │
│  ┌──────▼──────┐  ┌─────▼──────┐  ┌────▼──────────┐
│  │   SQLite    │  │  LLM Reply │  │ OBS / TTS    │
│  │  (History)  │  │  Generator │  │  Integration │
│  └─────────────┘  └────────────┘  └──────────────┘
│
└─ Bilibili Live Stream`;

/* ─────────────────────── Tech Stack Data ─────────────────────── */

const auditTech = [
  { name: 'LangGraph', description: 'Multi-node audit workflow orchestration', role: 'CORE' },
  { name: 'RAG Pipeline', description: 'Retrieval-augmented generation for context', role: 'AI' },
  { name: 'FastAPI', description: 'High-performance async API gateway', role: 'BACKEND' },
  { name: 'PostgreSQL', description: 'Document and audit record persistence', role: 'STORAGE' },
  { name: 'pgvector', description: 'Vector embedding storage and similarity search', role: 'STORAGE' },
  { name: 'Neo4j', description: 'Graph-based knowledge relationship mapping', role: 'STORAGE' },
  { name: 'OpenAI API', description: 'LLM for consistency analysis and generation', role: 'AI' },
  { name: 'Markdown Export', description: 'Structured report generation', role: 'OUTPUT' },
  { name: 'Source Tracking', description: 'Evidence chain for all audit decisions', role: 'FEATURE' },
];

const vtuberTech = [
  { name: 'LangGraph', description: 'Agent workflow state machine', role: 'CORE' },
  { name: 'FastAPI', description: 'Async API gateway + WebSocket', role: 'BACKEND' },
  { name: 'SQLite', description: 'Chat history and queue persistence', role: 'STORAGE' },
  { name: 'Danmaku SDK', description: 'Bilibili live stream integration', role: 'INPUT' },
  { name: 'OBS Mock', description: 'Scene control integration', role: 'OUTPUT' },
  { name: 'TTS Mock', description: 'Text-to-speech output', role: 'OUTPUT' },
  { name: 'Song Queue', description: 'Music request management', role: 'FEATURE' },
  { name: 'Risk Filter', description: 'Prompt injection detection', role: 'SECURITY' },
  { name: 'Web Dashboard', description: 'Real-time monitoring interface', role: 'UI' },
];

const ecommerceTech = [
  { name: 'PyTorch', description: 'Deep learning framework', role: 'CORE' },
  { name: 'ResNet18', description: 'CNN architecture for classification', role: 'MODEL' },
  { name: 'FastAPI', description: 'Async inference API server', role: 'BACKEND' },
  { name: 'Docker', description: 'Containerized deployment', role: 'DEVOPS' },
  { name: 'Image Preprocess', description: 'RGBA removal, aspect resize', role: 'PIPELINE' },
  { name: 'Native Frontend', description: 'Upload, display, auto-fill', role: 'UI' },
];

/* ─────────────────────── Status Badge ─────────────────────── */
function StatusBadge({ status }: { status: string }) {
  const glowColors: Record<string, string> = {
    COMPLETED: '#7B61FF',
    'IN PROGRESS': '#00D4FF',
    ACTIVE: '#27CA40',
  };
  const color = glowColors[status] || '#7B61FF';

  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] px-3 py-1 rounded-full"
      style={{
        color,
        backgroundColor: `${color}15`,
        boxShadow: `0 0 10px ${color}20`,
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
      {status}
    </span>
  );
}

/* ─────────────────────── Result Metric Card ─────────────────────── */
function ResultCard({
  metric,
  label,
  index,
  triggered,
}: {
  metric: string;
  label: string;
  index: number;
  triggered: boolean;
}) {
  return (
    <div
      className="p-6 rounded-xl transition-all duration-700"
      style={{
        background: 'linear-gradient(180deg, rgba(13,17,23,0.9) 0%, rgba(8,10,20,0.95) 100%)',
        border: '1px solid rgba(0, 212, 255, 0.06)',
        borderTop: '2px solid transparent',
        borderImage: 'linear-gradient(90deg, #00D4FF, #7B61FF, #FF3CAC) 1',
        borderImageSlice: '1 0 0 0',
        opacity: triggered ? 1 : 0,
        transform: triggered ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.2}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.2}s`,
      }}
    >
      <div className="gradient-text font-display text-3xl md:text-4xl font-bold tracking-[0.02em] mb-2">
        <AnimatedCounter target={metric} trigger={triggered} />
      </div>
      <p className="font-body text-sm" style={{ color: '#8B95A5' }}>
        {label}
      </p>
    </div>
  );
}

/* ─────────────────────── Three-Layer Architecture Block ─────────────────────── */
function LayerBlock({
  label,
  labelColor,
  items,
  slideDirection,
  delay,
  triggered,
}: {
  label: string;
  labelColor: string;
  items: string[];
  slideDirection: 'left' | 'right';
  delay: number;
  triggered: boolean;
}) {
  return (
    <div
      className="p-5 md:p-6 rounded-r-lg transition-all duration-600"
      style={{
        backgroundColor: '#0D1117',
        borderLeft: `4px solid ${labelColor}`,
        borderRadius: '0 8px 8px 0',
        opacity: triggered ? 1 : 0,
        transform: triggered
          ? 'translateX(0)'
          : `translateX(${slideDirection === 'left' ? '-40px' : '40px'})`,
        transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      <span
        className="font-mono text-xs tracking-[0.08em] font-medium mb-3 block"
        style={{ color: labelColor }}
      >
        {label}
      </span>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li
            key={item}
            className="font-mono text-xs tracking-[0.02em]"
            style={{ color: '#8B95A5', lineHeight: 1.8 }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────────────── Main Projects Page ─────────────────────── */
export default function Projects() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const heroBadgesRef = useRef<HTMLDivElement>(null);
  const project1Ref = useRef<HTMLDivElement>(null);
  const project2Ref = useRef<HTMLDivElement>(null);
  const project3Ref = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [p1ArchTriggered, setP1ArchTriggered] = useState(false);
  const [p2ArchTriggered, setP2ArchTriggered] = useState(false);
  const [p1ResultsTriggered, setP1ResultsTriggered] = useState(false);
  const [p2ResultsTriggered, setP2ResultsTriggered] = useState(false);
  const [p3ResultsTriggered, setP3ResultsTriggered] = useState(false);
  const [ctaTypingTriggered, setCtaTypingTriggered] = useState(false);
  const [ctaButtonsVisible, setCtaButtonsVisible] = useState(false);

  /* ── GSAP ScrollTrigger Entrance Animations ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero title entrance
      if (heroTitleRef.current) {
        gsap.fromTo(
          heroTitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
        );
      }
      // Hero subtitle entrance
      if (heroSubtitleRef.current) {
        gsap.fromTo(
          heroSubtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.4, ease: 'power3.out' }
        );
      }
      // Hero badges entrance
      if (heroBadgesRef.current) {
        const badges = heroBadgesRef.current.children;
        gsap.fromTo(
          badges,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, delay: 0.6, ease: 'power3.out' }
        );
      }

      // Project 1 section
      if (project1Ref.current) {
        const headerEls = project1Ref.current.querySelectorAll('.p1-header-animate');
        gsap.fromTo(
          headerEls[0],
          { opacity: 0, x: -30 },
          {
            opacity: 1, x: 0, duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: project1Ref.current, start: 'top 80%' },
          }
        );
        gsap.fromTo(
          headerEls[1],
          { opacity: 0 },
          {
            opacity: 1, duration: 0.5, delay: 0.3, ease: 'power3.out',
            scrollTrigger: { trigger: project1Ref.current, start: 'top 80%' },
          }
        );
        const visual = project1Ref.current.querySelector('.p1-visual');
        if (visual) {
          gsap.fromTo(
            visual,
            { opacity: 0, scale: 0.97 },
            {
              opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out',
              scrollTrigger: { trigger: visual, start: 'top 85%' },
            }
          );
        }
        const objective = project1Ref.current.querySelector('.p1-objective');
        if (objective) {
          gsap.fromTo(
            objective,
            { opacity: 0, y: 30 },
            {
              opacity: 1, y: 0, duration: 0.5, ease: 'power3.out',
              scrollTrigger: { trigger: objective, start: 'top 88%' },
            }
          );
        }
      }

      // Project 2 section
      if (project2Ref.current) {
        const headerEls = project2Ref.current.querySelectorAll('.p2-header-animate');
        gsap.fromTo(
          headerEls[0],
          { opacity: 0, x: -30 },
          {
            opacity: 1, x: 0, duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: project2Ref.current, start: 'top 80%' },
          }
        );
        gsap.fromTo(
          headerEls[1],
          { opacity: 0 },
          {
            opacity: 1, duration: 0.5, delay: 0.3, ease: 'power3.out',
            scrollTrigger: { trigger: project2Ref.current, start: 'top 80%' },
          }
        );
        const visual = project2Ref.current.querySelector('.p2-visual');
        if (visual) {
          gsap.fromTo(
            visual,
            { opacity: 0, scale: 0.97 },
            {
              opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out',
              scrollTrigger: { trigger: visual, start: 'top 85%' },
            }
          );
        }
        const objective = project2Ref.current.querySelector('.p2-objective');
        if (objective) {
          gsap.fromTo(
            objective,
            { opacity: 0, y: 30 },
            {
              opacity: 1, y: 0, duration: 0.5, ease: 'power3.out',
              scrollTrigger: { trigger: objective, start: 'top 88%' },
            }
          );
        }
      }

      // Project 3 section
      if (project3Ref.current) {
        const headerEls = project3Ref.current.querySelectorAll('.p3-header-animate');
        gsap.fromTo(
          headerEls[0],
          { opacity: 0, x: -30 },
          {
            opacity: 1, x: 0, duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: project3Ref.current, start: 'top 80%' },
          }
        );
        gsap.fromTo(
          headerEls[1],
          { opacity: 0 },
          {
            opacity: 1, duration: 0.5, delay: 0.3, ease: 'power3.out',
            scrollTrigger: { trigger: project3Ref.current, start: 'top 80%' },
          }
        );
        const visual = project3Ref.current.querySelector('.p3-visual');
        if (visual) {
          gsap.fromTo(
            visual,
            { opacity: 0, scale: 0.97 },
            {
              opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out',
              scrollTrigger: { trigger: visual, start: 'top 85%' },
            }
          );
        }
        const objective = project3Ref.current.querySelector('.p3-objective');
        if (objective) {
          gsap.fromTo(
            objective,
            { opacity: 0, y: 30 },
            {
              opacity: 1, y: 0, duration: 0.5, ease: 'power3.out',
              scrollTrigger: { trigger: objective, start: 'top 88%' },
            }
          );
        }
      }

      // CTA section
      if (ctaRef.current) {
        const terminalLine = ctaRef.current.querySelector('.cta-terminal');
        if (terminalLine) {
          ScrollTrigger.create({
            trigger: ctaRef.current,
            start: 'top 80%',
            onEnter: () => setCtaTypingTriggered(true),
          });
        }
      }
    });

    return () => ctx.revert();
  }, []);

  /* ── Intersection observers for architecture diagrams & results ── */
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const createObserver = (
      el: HTMLElement | null,
      callback: () => void
    ) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              callback();
              obs.unobserve(el);
            }
          });
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    };

    createObserver(
      project1Ref.current?.querySelector('.p1-arch-trigger') as HTMLElement | null,
      () => setP1ArchTriggered(true)
    );
    createObserver(
      project2Ref.current?.querySelector('.p2-arch-trigger') as HTMLElement | null,
      () => setP2ArchTriggered(true)
    );
    createObserver(
      project1Ref.current?.querySelector('.p1-results-trigger') as HTMLElement | null,
      () => setP1ResultsTriggered(true)
    );
    createObserver(
      project2Ref.current?.querySelector('.p2-results-trigger') as HTMLElement | null,
      () => setP2ResultsTriggered(true)
    );
    createObserver(
      project3Ref.current?.querySelector('.p3-results-trigger') as HTMLElement | null,
      () => setP3ResultsTriggered(true)
    );

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const onCtaTypingDone = useCallback(() => {
    setTimeout(() => setCtaButtonsVisible(true), 200);
  }, []);

  return (
    <div style={{ position: 'relative', zIndex: 10 }}>
      {/* ════════════════════ PAGE HERO ════════════════════ */}
      <section
        ref={heroRef}
        className="relative flex flex-col items-center justify-center overflow-hidden"
        style={{
          minHeight: '45vh',
          background: 'linear-gradient(135deg, #080A14 0%, #0D1321 40%, #111827 100%)',
          paddingTop: '72px',
        }}
      >
        <ParticleField count={40} />

        <div className="relative z-10 text-center px-6 max-w-[800px] mx-auto">
          {/* Breadcrumb */}
          <div
            className="font-mono text-xs tracking-[0.08em] mb-6"
            style={{ color: '#4A5568' }}
          >
            <Link to="/" className="hover:text-[#00D4FF] transition-colors duration-200">
              MAIN TERMINAL
            </Link>
            <span className="mx-2">&gt;</span>
            <span style={{ color: '#00D4FF' }}>MISSION ARCHIVE</span>
          </div>

          {/* Page Title */}
          <h1
            ref={heroTitleRef}
            className="font-display font-bold tracking-[0.02em] text-glow-cyan opacity-0"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              lineHeight: 1.15,
              color: '#E8ECF1',
            }}
          >
            MISSION ARCHIVE
          </h1>

          {/* Subtitle */}
          <p
            ref={heroSubtitleRef}
            className="font-body text-lg mt-4 opacity-0"
            style={{ color: '#8B95A5', letterSpacing: '0.01em', lineHeight: 1.7 }}
          >
            Classified Project Dossiers // Technical Deep-Dives &amp; Architecture Analysis
          </p>

          {/* Mission Manifest Badges */}
          <div ref={heroBadgesRef} className="flex flex-wrap justify-center gap-3 mt-8">
            {[
              { code: 'M-01', color: '#00D4FF' },
              { code: 'M-02', color: '#FF3CAC' },
              { code: 'M-03', color: '#7B61FF' },
            ].map((m) => (
              <div
                key={m.code}
                className="flex items-center gap-2 px-4 py-2 rounded font-mono text-xs tracking-[0.08em] opacity-0"
                style={{
                  backgroundColor: '#0D1117',
                  border: '1px solid rgba(0, 212, 255, 0.1)',
                  borderRadius: '4px',
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                <span style={{ color: '#8B95A5' }}>{m.code}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ PROJECT 1 ════════════════════ */}
      <section
        ref={project1Ref}
        className="w-full"
        style={{
          paddingTop: '8rem',
          paddingBottom: '6rem',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
        }}
      >
        <div className="max-w-[1100px] mx-auto space-y-12">
          {/* Mission Header */}
          <div className="space-y-4">
            <div className="p1-header-animate">
              <span
                className="font-mono text-xs tracking-[0.08em] block mb-2"
                style={{ color: '#00D4FF' }}
              >
                MISSION-01
              </span>
              <h2
                className="font-display text-2xl md:text-3xl font-normal tracking-[0.04em]"
                style={{ color: '#E8ECF1', lineHeight: 1.2 }}
              >
                二次元IP设定一致性审核与问答系统
              </h2>
              <h3
                className="font-body text-xl font-semibold mt-2 tracking-[0.02em]"
                style={{ color: '#8B95A5' }}
              >
                Anime IP Consistency Audit &amp; Q&amp;A System
              </h3>
            </div>
            <div className="p1-header-animate flex flex-wrap items-center gap-4 md:gap-6 pt-2">
              <StatusBadge status="COMPLETED" />
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#4A5568' }}>
                2026.05 — 2026.06
              </span>
              <span
                className="font-mono text-xs tracking-[0.08em]"
                style={{ color: '#00D4FF' }}
              >
                INDEPENDENT DEVELOPMENT
              </span>
            </div>
          </div>

          {/* Mission Visual */}
          <div
            className="p1-visual p-6 md:p-8 rounded-xl flex items-center justify-center opacity-0"
            style={{
              backgroundColor: '#0D1117',
              boxShadow: '0 4px 24px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 212, 255, 0.1)',
              maxHeight: '400px',
            }}
          >
            <img
              src="/project-audit-visual.png"
              alt="Anime IP Audit System Visual"
              className="w-full h-auto object-contain"
              style={{ maxHeight: '340px' }}
            />
          </div>

          {/* Objective Block */}
          <div className="p1-objective opacity-0">
            <div
              className="pl-4 py-1 mb-3"
              style={{ borderLeft: '2px solid #00D4FF' }}
            >
              <span
                className="font-mono text-xs tracking-[0.08em]"
                style={{ color: '#00D4FF' }}
              >
                MISSION OBJECTIVE
              </span>
            </div>
            <p
              className="font-body text-base leading-relaxed"
              style={{ color: '#8B95A5', lineHeight: 1.8 }}
            >
              面向小说、游戏、动漫等IP内容团队，解决剧情审核时反复翻设定文档、容易漏查人设/世界观/时间线冲突的问题，降低内容返工成本。将人工经验判断转为带证据链的结构化审核流程。
            </p>
          </div>

          {/* Architecture Diagram */}
          <div className="p1-arch-trigger">
            <div className="pl-4 py-1 mb-4" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                SYSTEM ARCHITECTURE
              </span>
            </div>
            <TerminalWindow title="architecture_diagram_v1.sys">
              <pre className="whitespace-pre overflow-x-auto" style={{ fontSize: '0.6875rem', lineHeight: 1.6 }}>
                <TypingText
                  text={auditArch}
                  speed={8}
                  trigger={p1ArchTriggered}
                />
              </pre>
            </TerminalWindow>
          </div>

          {/* Technical Stack Grid */}
          <div>
            <div className="pl-4 py-1 mb-4" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                TECHNICAL COMPONENTS
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {auditTech.map((tech, i) => (
                <TechCard key={tech.name} {...tech} index={i} />
              ))}
            </div>
          </div>

          {/* Results Dashboard */}
          <div className="p1-results-trigger">
            <div className="pl-4 py-1 mb-4" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                MISSION RESULTS
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ResultCard metric="100%" label="Structured Audit Coverage" index={0} triggered={p1ResultsTriggered} />
              <ResultCard metric="3x" label="Efficiency vs Manual Review" index={1} triggered={p1ResultsTriggered} />
              <ResultCard metric="∞" label="Scalable to Multiple IPs" index={2} triggered={p1ResultsTriggered} />
              <ResultCard metric="24/7" label="Automated Q&amp;A Available" index={3} triggered={p1ResultsTriggered} />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ PROJECT 2 ════════════════════ */}
      <section
        ref={project2Ref}
        className="w-full"
        style={{
          paddingTop: '8rem',
          paddingBottom: '6rem',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          background: 'linear-gradient(180deg, #080A14 0%, #0A0E1A 30%, #080A14 100%)',
        }}
      >
        <div className="max-w-[1100px] mx-auto space-y-12">
          {/* Mission Header */}
          <div className="space-y-4">
            <div className="p2-header-animate">
              <span className="font-mono text-xs tracking-[0.08em] block mb-2" style={{ color: '#00D4FF' }}>
                MISSION-02
              </span>
              <h2
                className="font-display text-2xl md:text-3xl font-normal tracking-[0.04em]"
                style={{ color: '#E8ECF1', lineHeight: 1.2 }}
              >
                B站VTuber实时互动与控场Agent
              </h2>
              <h3 className="font-body text-xl font-semibold mt-2 tracking-[0.02em]" style={{ color: '#8B95A5' }}>
                Bilibili VTuber Live Interaction &amp; Moderation Agent
              </h3>
            </div>
            <div className="p2-header-animate flex flex-wrap items-center gap-4 md:gap-6 pt-2">
              <StatusBadge status="COMPLETED" />
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#4A5568' }}>
                2026.04 — 2026.05
              </span>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                INDEPENDENT DEVELOPMENT
              </span>
            </div>
          </div>

          {/* Mission Visual */}
          <div
            className="p2-visual p-6 md:p-8 rounded-xl flex items-center justify-center opacity-0"
            style={{
              backgroundColor: '#0D1117',
              boxShadow: '0 4px 24px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 212, 255, 0.1)',
              maxHeight: '400px',
            }}
          >
            <img
              src="/project-vtuber-visual.png"
              alt="VTuber Live Agent Visual"
              className="w-full h-auto object-contain"
              style={{ maxHeight: '340px' }}
            />
          </div>

          {/* Objective Block */}
          <div className="p2-objective opacity-0">
            <div className="pl-4 py-1 mb-3" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                MISSION OBJECTIVE
              </span>
            </div>
            <p className="font-body text-base leading-relaxed" style={{ color: '#8B95A5', lineHeight: 1.8 }}>
              面向VTuber直播间，辅助处理弹幕互动、点歌队列、OBS控场和高风险发言拦截，降低主播人工控场压力。实现本地可运行的直播互动Agent Demo，支持聊天、点歌、查队列、切场景、Prompt Injection拦截和Web演示台展示。
            </p>
          </div>

          {/* Architecture Diagram */}
          <div className="p2-arch-trigger">
            <div className="pl-4 py-1 mb-4" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                SYSTEM ARCHITECTURE
              </span>
            </div>
            <TerminalWindow title="architecture_diagram_v2.sys">
              <pre className="whitespace-pre overflow-x-auto" style={{ fontSize: '0.6875rem', lineHeight: 1.6 }}>
                <TypingText text={vtuberArch} speed={8} trigger={p2ArchTriggered} />
              </pre>
            </TerminalWindow>
          </div>

          {/* Technical Stack Grid */}
          <div>
            <div className="pl-4 py-1 mb-4" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                TECHNICAL COMPONENTS
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {vtuberTech.map((tech, i) => (
                <TechCard key={tech.name} {...tech} index={i} />
              ))}
            </div>
          </div>

          {/* Results Dashboard */}
          <div className="p2-results-trigger">
            <div className="pl-4 py-1 mb-4" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                MISSION RESULTS
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ResultCard metric="5+" label="Integrated Services" index={0} triggered={p2ResultsTriggered} />
              <ResultCard metric="&lt;100ms" label="Average Response Time" index={1} triggered={p2ResultsTriggered} />
              <ResultCard metric="100%" label="Prompt Injection Blocked" index={2} triggered={p2ResultsTriggered} />
              <ResultCard metric="24/7" label="Continuous Operation" index={3} triggered={p2ResultsTriggered} />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ PROJECT 3 ════════════════════ */}
      <section
        ref={project3Ref}
        className="w-full"
        style={{
          paddingTop: '8rem',
          paddingBottom: '6rem',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
        }}
      >
        <div className="max-w-[1100px] mx-auto space-y-12">
          {/* Mission Header */}
          <div className="space-y-4">
            <div className="p3-header-animate">
              <span className="font-mono text-xs tracking-[0.08em] block mb-2" style={{ color: '#00D4FF' }}>
                MISSION-03
              </span>
              <h2
                className="font-display text-2xl md:text-3xl font-normal tracking-[0.04em]"
                style={{ color: '#E8ECF1', lineHeight: 1.2 }}
              >
                电商商品智能分类上架系统
              </h2>
              <h3 className="font-body text-xl font-semibold mt-2 tracking-[0.02em]" style={{ color: '#8B95A5' }}>
                E-Commerce Product Auto-Classification &amp; Listing System
              </h3>
            </div>
            <div className="p3-header-animate flex flex-wrap items-center gap-4 md:gap-6 pt-2">
              <StatusBadge status="COMPLETED" />
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#4A5568' }}>
                2026.03 — 2026.04
              </span>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                INDEPENDENT DEVELOPMENT
              </span>
            </div>
          </div>

          {/* Mission Visual */}
          <div
            className="p3-visual p-6 md:p-8 rounded-xl flex items-center justify-center opacity-0"
            style={{
              backgroundColor: '#0D1117',
              boxShadow: '0 4px 24px rgba(0, 0, 0, 0.5), 0 0 1px rgba(0, 212, 255, 0.1)',
              maxHeight: '400px',
            }}
          >
            <img
              src="/project-ecommerce-visual.png"
              alt="E-Commerce Classification System Visual"
              className="w-full h-auto object-contain"
              style={{ maxHeight: '340px' }}
            />
          </div>

          {/* Objective Block */}
          <div className="p3-objective opacity-0">
            <div className="pl-4 py-1 mb-3" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                MISSION OBJECTIVE
              </span>
            </div>
            <p className="font-body text-base leading-relaxed" style={{ color: '#8B95A5', lineHeight: 1.8 }}>
              基于PyTorch与ResNet18架构构建图像分类模型，支持45类商品识别。采用FastAPI构建高并发异步服务，端到端推理响应延迟控制在1秒内。前端实现拖拽上传、AI识别置信度展示及表单自动填充。
            </p>
          </div>

          {/* Three-Layer Architecture */}
          <div>
            <div className="pl-4 py-1 mb-4" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                THREE-LAYER ARCHITECTURE
              </span>
            </div>
            <div className="space-y-4 relative">
              {/* Model Layer */}
              <LayerBlock
                label="MODEL LAYER"
                labelColor="#FFD700"
                items={[
                  'Architecture: ResNet18 (PyTorch)',
                  'Classes: 45 product categories',
                  'Augmentation: Color jitter, random crop, horizontal flip',
                  'Test Accuracy: 85%+',
                ]}
                slideDirection="left"
                delay={0}
                triggered={true}
              />
              {/* Connecting arrow */}
              <div className="flex justify-center">
                <svg width="20" height="24" viewBox="0 0 20 24" fill="none" style={{ opacity: 0.3 }}>
                  <path d="M10 0L10 20M10 20L4 14M10 20L16 14" stroke="#4A5568" strokeWidth="1.5" />
                </svg>
              </div>
              {/* Engineering Layer */}
              <LayerBlock
                label="ENGINEERING LAYER"
                labelColor="#00D4FF"
                items={[
                  'Framework: FastAPI (async)',
                  'Preprocessing: RGBA channel removal, aspect-ratio-preserving resize',
                  'Latency: End-to-end &lt; 1 second',
                  'Deployment: Docker containerized',
                ]}
                slideDirection="right"
                delay={0.1}
                triggered={true}
              />
              {/* Connecting arrow */}
              <div className="flex justify-center">
                <svg width="20" height="24" viewBox="0 0 20 24" fill="none" style={{ opacity: 0.3 }}>
                  <path d="M10 0L10 20M10 20L4 14M10 20L16 14" stroke="#4A5568" strokeWidth="1.5" />
                </svg>
              </div>
              {/* Frontend Layer */}
              <LayerBlock
                label="FRONTEND LAYER"
                labelColor="#7B61FF"
                items={[
                  'Native frontend stack (HTML/CSS/JS)',
                  'Drag-and-drop image upload',
                  'Real-time confidence visualization',
                  'Auto-fill classification form fields',
                ]}
                slideDirection="left"
                delay={0.2}
                triggered={true}
              />
            </div>
          </div>

          {/* Technical Stack Grid */}
          <div>
            <div className="pl-4 py-1 mb-4" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                TECHNICAL COMPONENTS
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {ecommerceTech.map((tech, i) => (
                <TechCard key={tech.name} {...tech} index={i} />
              ))}
            </div>
          </div>

          {/* Results Dashboard */}
          <div className="p3-results-trigger">
            <div className="pl-4 py-1 mb-4" style={{ borderLeft: '2px solid #00D4FF' }}>
              <span className="font-mono text-xs tracking-[0.08em]" style={{ color: '#00D4FF' }}>
                MISSION RESULTS
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ResultCard metric="45" label="Product Categories" index={0} triggered={p3ResultsTriggered} />
              <ResultCard metric="85%+" label="Test Accuracy" index={1} triggered={p3ResultsTriggered} />
              <ResultCard metric="&lt;1s" label="Inference Latency" index={2} triggered={p3ResultsTriggered} />
              <ResultCard metric="100%" label="Form Auto-Fill Rate" index={3} triggered={p3ResultsTriggered} />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ BACK TO TERMINAL CTA ════════════════════ */}
      <section
        ref={ctaRef}
        className="w-full flex flex-col items-center justify-center text-center"
        style={{
          paddingTop: '6rem',
          paddingBottom: '6rem',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
        }}
      >
        <div className="max-w-[600px] mx-auto space-y-8">
          {/* Terminal Command Line */}
          <div className="cta-terminal text-left">
            <p className="font-mono text-sm" style={{ color: '#8B95A5', lineHeight: 1.8 }}>
              <TypingText
                text={"> All missions reviewed.\n> Return to Main Terminal? [Y/n]"}
                speed={30}
                trigger={ctaTypingTriggered}
                onComplete={onCtaTypingDone}
              />
            </p>
          </div>

          {/* Action Buttons */}
          <div
            className="flex flex-wrap justify-center gap-6"
            style={{
              opacity: ctaButtonsVisible ? 1 : 0,
              transform: ctaButtonsVisible ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.5s ease, transform 0.5s ease',
            }}
          >
            <Link
              to="/"
              className="inline-block font-mono text-xs uppercase tracking-[0.08em] px-8 py-3 rounded transition-all duration-200 hover:scale-[1.02]"
              style={{
                color: '#00D4FF',
                border: '1px solid #00D4FF',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 212, 255, 0.08)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.4), 0 0 60px rgba(0, 212, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Return to Terminal
            </Link>
            <Link
              to="/contact"
              className="inline-block font-mono text-xs uppercase tracking-[0.08em] px-8 py-3 rounded transition-all duration-200 hover:scale-[1.02]"
              style={{
                color: '#7B61FF',
                border: '1px solid #7B61FF',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(123, 97, 255, 0.08)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(123, 97, 255, 0.4), 0 0 60px rgba(123, 97, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Contact Operative
            </Link>
          </div>

          {/* Decorative gradient line */}
          <div
            className="mx-auto"
            style={{
              width: '300px',
              height: '1px',
              background: 'linear-gradient(90deg, #00D4FF, #7B61FF, #FF3CAC, #FFD700)',
              opacity: ctaButtonsVisible ? 1 : 0,
              transform: ctaButtonsVisible ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s',
            }}
          />
        </div>
      </section>
    </div>
  );
}
