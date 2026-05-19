import { useEffect, useRef } from 'react'
import { Outlet } from 'react-router-dom'
import Lenis from 'lenis'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.2,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative min-h-[100dvh] bg-[#080A14] scan-line">
      {/* Grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none grid-overlay"
        style={{ zIndex: 0 }}
      />

      <Navbar />

      <main style={{ position: 'relative', zIndex: 10 }}>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
