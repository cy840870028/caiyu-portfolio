import { useEffect, useRef } from 'react'

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = footerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
          }
        })
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <footer
      ref={footerRef}
      className="w-full relative"
      style={{
        backgroundColor: '#080A14',
        borderTop: '1px solid rgba(0, 212, 255, 0.06)',
        padding: '4rem 1.5rem',
        opacity: 0,
        transform: 'translateY(20px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      }}
    >
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="font-mono text-xs tracking-[0.08em] text-[#4A5568]">
          &copy; 2025 CAI YU // 全部系统运行正常 ALL SYSTEMS OPERATIONAL
        </span>

        <div className="relative w-12 h-12 flex items-center justify-center">
          <img
            src="/footer-hexagon.png"
            alt=""
            className="w-12 h-12 animate-rotate"
            style={{ opacity: 0.2 }}
          />
        </div>

        <span className="font-mono text-xs tracking-[0.08em] text-[#4A5568]">
          使用 React + TypeScript + Tailwind 构建
        </span>
      </div>
    </footer>
  )
}
