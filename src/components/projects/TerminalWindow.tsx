import type { ReactNode } from 'react';

interface TerminalWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export default function TerminalWindow({ title, children, className = '' }: TerminalWindowProps) {
  return (
    <div
      className={`w-full rounded-lg overflow-hidden ${className}`}
      style={{
        backgroundColor: '#0A0E1A',
        border: '1px solid rgba(0, 212, 255, 0.1)',
      }}
    >
      {/* Top bar */}
      <div
        className="flex items-center px-3 h-10 gap-2"
        style={{ backgroundColor: 'rgba(8, 10, 20, 0.8)' }}
      >
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF5F56' }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#27CA40' }} />
        </div>
        <span
          className="font-mono text-xs tracking-[0.08em] flex-1 text-center"
          style={{ color: '#4A5568' }}
        >
          {title}
        </span>
      </div>

      {/* Content area */}
      <div
        className="p-4 md:p-6 overflow-x-auto"
        style={{
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '0.8125rem',
          fontWeight: 500,
          letterSpacing: '0.02em',
          lineHeight: 1.8,
          color: '#8B95A5',
        }}
      >
        {children}
      </div>
    </div>
  );
}
