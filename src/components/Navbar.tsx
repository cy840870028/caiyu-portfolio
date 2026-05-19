import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: '档案 Profile', href: '/#profile', section: 'profile' },
  { label: '技能 Skills', href: '/#skills', section: 'skills' },
  { label: '项目 Projects', href: '/#projects', section: 'projects' },
  { label: '联系 Contact', href: '/#contact', section: 'contact' },
]

export default function Navbar() {
  const [visible, setVisible] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 100)

      if (isHome) {
        const sections = ['profile', 'skills', 'projects', 'contact']
        for (const id of sections) {
          const el = document.getElementById(id)
          if (el) {
            const rect = el.getBoundingClientRect()
            if (rect.top <= 150 && rect.bottom > 150) {
              setActiveSection(id)
              break
            }
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHome])

  const scrollToSection = useCallback((sectionId: string) => {
    if (!isHome) return
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileOpen(false)
  }, [isHome])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out"
        style={{
          transform: visible ? 'translateY(0)' : 'translateY(-100%)',
          backgroundColor: 'rgba(17, 24, 39, 0.7)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(0, 212, 255, 0.08)',
          height: '72px',
        }}
      >
        <div className="max-w-[1280px] mx-auto h-full flex items-center justify-between px-6 lg:px-12">
          <Link
            to="/"
            className="font-mono text-[1.25rem] font-semibold tracking-[0.02em] text-[#00D4FF] animate-glow-pulse"
          >
            CY.TERMINAL
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.section)}
                className="relative font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-200 hover:text-[#00D4FF] hover:scale-105"
                style={{
                  color: activeSection === link.section ? '#00D4FF' : '#8B95A5',
                  borderBottom: activeSection === link.section ? '2px solid #00D4FF' : '2px solid transparent',
                  textShadow: activeSection === link.section ? '0 0 10px rgba(0, 212, 255, 0.5), 0 0 40px rgba(0, 212, 255, 0.3)' : 'none',
                  paddingBottom: '4px',
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-[#00D4FF]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8"
          style={{
            backgroundColor: 'rgba(8, 10, 20, 0.97)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <button
            className="absolute top-5 right-6 text-[#00D4FF]"
            onClick={() => setMobileOpen(false)}
            aria-label="收起 Close menu"
          >
            <X size={28} />
          </button>
          {navLinks.map((link, i) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.section)}
              className="font-display text-2xl uppercase tracking-[0.02em] text-[#E8ECF1] hover:text-[#00D4FF] transition-all duration-200"
              style={{
                animation: `slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s both`,
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </>
  )
}
