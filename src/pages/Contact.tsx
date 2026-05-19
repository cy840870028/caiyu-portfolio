import { useCallback } from 'react'
import TerminalBoot from '@/components/contact/TerminalBoot'
import CommandInterface from '@/components/contact/CommandInterface'
import DirectChannel from '@/components/contact/DirectChannel'
import SocialLinks from '@/components/contact/SocialLinks'
import TerminalSignOff from '@/components/contact/TerminalSignOff'
import FloatingCommandBar from '@/components/contact/FloatingCommandBar'

export default function Contact() {
  const handleCommand = useCallback((cmd: string) => {
    // Commands typed during boot are forwarded to the floating command bar
    const event = new CustomEvent('terminal-command', { detail: cmd })
    window.dispatchEvent(event)
  }, [])

  const handleClear = useCallback(() => {
    // Trigger a page re-mount of terminal sections
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => {
      window.location.reload()
    }, 500)
  }, [])

  return (
    <div style={{ position: 'relative', zIndex: 10 }}>
      {/* Terminal Login / Boot Sequence */}
      <TerminalBoot
        onCommand={handleCommand}
      />

      {/* Command Interface */}
      <CommandInterface />

      {/* Direct Channel - Holographic Access Cards */}
      <DirectChannel />

      {/* Social Links - Terminal Directory */}
      <SocialLinks />

      {/* Terminal Sign-Off */}
      <TerminalSignOff />

      {/* Persistent Floating Command Input */}
      <FloatingCommandBar onClear={handleClear} />
    </div>
  )
}
