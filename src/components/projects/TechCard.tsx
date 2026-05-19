import { useRef, useEffect, useState } from 'react';

interface TechCardProps {
  name: string;
  description: string;
  role: string;
  index: number;
}

const roleColors: Record<string, string> = {
  CORE: '#00D4FF',
  AI: '#FF3CAC',
  BACKEND: '#7B61FF',
  STORAGE: '#FFD700',
  OUTPUT: '#00D4FF',
  FEATURE: '#7B61FF',
  INPUT: '#FF3CAC',
  SECURITY: '#FF5F56',
  UI: '#27CA40',
  MODEL: '#FFD700',
  DEVOPS: '#00D4FF',
  PIPELINE: '#7B61FF',
};

export default function TechCard({ name, description, role, index }: TechCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setVisible(true), index * 80);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="p-4 rounded-lg transition-all duration-500"
      style={{
        backgroundColor: '#0D1117',
        border: '1px solid rgba(0, 212, 255, 0.06)',
        borderRadius: '8px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'scale(1)' : 'scale(0.95)',
        transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s`,
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-body text-sm font-bold" style={{ color: '#E8ECF1' }}>
          {name}
        </span>
        <span
          className="font-mono text-xs tracking-[0.08em] px-2 py-0.5 rounded"
          style={{
            color: roleColors[role] || '#00D4FF',
            backgroundColor: `${roleColors[role] || '#00D4FF'}15`,
          }}
        >
          {role}
        </span>
      </div>
      <p className="font-mono text-xs tracking-[0.08em]" style={{ color: '#4A5568' }}>
        {description}
      </p>
    </div>
  );
}
