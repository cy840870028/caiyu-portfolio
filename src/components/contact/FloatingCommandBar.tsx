import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

interface Toast {
  id: number
  message: string
  type: 'success' | 'info' | 'error'
}

const COMMANDS: Record<string, string> = {
  help: 'Available commands: help, email, phone, github, clear, exit',
  email: 'Email: 840870028@qq.com',
  phone: 'Phone: 15821415582',
  github: 'GitHub: github.com',
  clear: 'Terminal cleared.',
  exit: 'Returning to home...',
}

interface FloatingCommandBarProps {
  onClear?: () => void
}

export default function FloatingCommandBar({ onClear }: FloatingCommandBarProps) {
  const [input, setInput] = useState('')
  const [toasts, setToasts] = useState<Toast[]>([])
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const toastIdRef = useRef(0)
  const navigate = useNavigate()

  const showToast = useCallback((message: string, type: Toast['type'] = 'info') => {
    toastIdRef.current++
    const id = toastIdRef.current
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }, [])

  const handleCopy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(`Copied: ${text}`, 'success')
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      showToast(`Copied: ${text}`, 'success')
    }
  }, [showToast])

  const handleSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault()
      const cmd = input.trim().toLowerCase()
      if (!cmd) return

      switch (cmd) {
        case 'help':
          showToast(COMMANDS.help, 'info')
          break
        case 'email':
          handleCopy('840870028@qq.com')
          showToast(COMMANDS.email, 'success')
          break
        case 'phone':
          handleCopy('15821415582')
          showToast(COMMANDS.phone, 'success')
          break
        case 'github':
          window.open('https://github.com', '_blank', 'noopener,noreferrer')
          showToast(COMMANDS.github, 'info')
          break
        case 'clear':
          onClear?.()
          showToast(COMMANDS.clear, 'info')
          break
        case 'exit':
          showToast(COMMANDS.exit, 'info')
          setTimeout(() => navigate('/'), 500)
          break
        default:
          showToast(`Unknown command: "${cmd}". Type 'help' for available commands.`, 'error')
      }

      setInput('')
    },
    [input, showToast, handleCopy, onClear, navigate]
  )

  // Keyboard shortcut: `/` to focus input
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <>
      {/* Floating command bar */}
      <div
        className="fixed bottom-5 left-5 z-[60] flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-300"
        style={{
          backgroundColor: '#0A0E1A',
          border: focused
            ? '1px solid rgba(0, 212, 255, 0.3)'
            : '1px solid rgba(0, 212, 255, 0.1)',
          boxShadow: focused
            ? '0 0 20px rgba(0, 212, 255, 0.2), 0 4px 24px rgba(0, 0, 0, 0.5)'
            : '0 4px 24px rgba(0, 0, 0, 0.3)',
        }}
      >
        <span className="font-mono text-sm text-[#00D4FF] select-none">&gt;</span>
        <form onSubmit={handleSubmit} className="flex items-center">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Type a command..."
            className="font-mono text-sm bg-transparent border-none outline-none"
            style={{
              color: '#E8ECF1',
              width: '260px',
            }}
            spellCheck={false}
            autoComplete="off"
          />
        </form>
      </div>

      {/* Toast notifications */}
      <div className="fixed bottom-20 left-5 z-[60] flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="px-4 py-2 rounded-lg font-mono text-xs tracking-[0.02em] transition-all duration-300"
            style={{
              backgroundColor: 'rgba(10, 14, 26, 0.95)',
              border: `1px solid ${
                toast.type === 'success'
                  ? 'rgba(39, 202, 64, 0.3)'
                  : toast.type === 'error'
                    ? 'rgba(255, 95, 86, 0.3)'
                    : 'rgba(0, 212, 255, 0.2)'
              }`,
              color:
                toast.type === 'success'
                  ? '#27CA40'
                  : toast.type === 'error'
                    ? '#FF5F56'
                    : '#00D4FF',
              animation: 'slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              backdropFilter: 'blur(8px)',
            }}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </>
  )
}
