import { useEffect, useRef, useState, useCallback } from 'react'

function TerminalWindow({
  title,
  children,
  onVisible,
}: {
  title: string
  children: React.ReactNode
  onVisible?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            onVisible?.()
          }
        })
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [onVisible])

  return (
    <div
      ref={ref}
      className="rounded-lg border overflow-hidden"
      style={{
        backgroundColor: '#0A0E1A',
        borderColor: 'rgba(0, 212, 255, 0.1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Top bar */}
      <div
        className="relative flex items-center px-3"
        style={{
          height: 40,
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          borderBottom: '1px solid rgba(0, 212, 255, 0.06)',
        }}
      >
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF5F56' }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#27CA40' }} />
        </div>
        <span className="absolute left-1/2 -translate-x-1/2 font-mono text-xs tracking-[0.08em] text-[#4A5568]">
          {title}
        </span>
      </div>
      <div className="p-6 lg:p-8 font-mono text-[0.8125rem] font-medium leading-relaxed text-[#8B95A5]">
        {children}
      </div>
    </div>
  )
}

function TypingText({ text, speed = 15, startTyping = false }: { text: string; speed?: number; startTyping?: boolean }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    if (!startTyping) return
    let idx = 0
    const interval = setInterval(() => {
      idx++
      setDisplayed(text.slice(0, idx))
      if (idx >= text.length) clearInterval(interval)
    }, speed)
    return () => clearInterval(interval)
  }, [startTyping, text, speed])

  return (
    <span>
      {displayed}
      {startTyping && displayed.length < text.length && (
        <span className="animate-cursor-blink text-[#00D4FF]">_</span>
      )}
    </span>
  )
}

function CopyableLine({
  label,
  value,
}: {
  label: string
  value: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [value])

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[#4A5568]">{label} </span>
      <button
        onClick={handleCopy}
        className="transition-colors duration-200"
        style={{
          color: copied ? '#00D4FF' : '#8B95A5',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '0.8125rem',
        }}
      >
        {value}
      </button>
      <button
        onClick={handleCopy}
        className="font-mono text-xs tracking-[0.08em] text-[#00D4FF] hover:underline cursor-pointer"
        style={{ background: 'none', border: 'none', fontSize: '0.7rem' }}
      >
        {copied ? '[已复制 COPIED ✓]' : '[复制 COPY]'}
      </button>
    </div>
  )
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)
  const [typingStarted, setTypingStarted] = useState(false)
  const [buttonsVisible, setButtonsVisible] = useState(false)
  const [closingVisible, setClosingVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHeaderVisible(true)
          }
        })
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  /* When typing finishes, show buttons */
  useEffect(() => {
    if (!typingStarted) return
    const t = setTimeout(() => setButtonsVisible(true), 3500)
    const t2 = setTimeout(() => setClosingVisible(true), 4000)
    return () => { clearTimeout(t); clearTimeout(t2) }
  }, [typingStarted])

  const contactText = `> 正在建立安全连接 Establishing secure connection...
> 协议 Protocol: CONTACT_CHANNEL v2.1
> 加密 Encryption: AES-256 ✓

========================================
操作员 OPERATIVE: 蔡宇 Cai Yu
状态 STATUS: 开放机会 Available
========================================`

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText('840870028@qq.com')
  }, [])

  const handleCopyPhone = useCallback(() => {
    navigator.clipboard.writeText('15821415582')
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative"
      style={{
        minHeight: '80vh',
        paddingTop: '8rem',
        paddingBottom: '8rem',
      }}
    >
      <div className="max-w-[800px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div
          className="mb-10"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <span className="font-mono text-xs tracking-[0.08em] gradient-text">
            // 04
          </span>
          <h2
            className="font-display font-bold text-[#E8ECF1] mt-2 mb-4"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              letterSpacing: '0.02em',
              lineHeight: 1.15,
            }}
          >
            通讯频道 COMMUNICATION CHANNEL
          </h2>
          <div className="w-20 h-[1px] gradient-rainbow" />
        </div>

        {/* 联系 Contact Terminal */}
        <TerminalWindow
          title="contact_protocol.exe"
          onVisible={() => setTimeout(() => setTypingStarted(true), 300)}
        >
          <div className="whitespace-pre-line">
            <TypingText text={contactText} speed={15} startTyping={typingStarted} />
          </div>

          {/* Interactive contact lines - only show after typing starts */}
          {typingStarted && (
            <div className="mt-4 space-y-2">
              <div className="whitespace-pre-line">
                <br />
              </div>
              <div className="text-[#4A5568]">{'[直接线路 DIRECT LINE]'}</div>
              <CopyableLine label="电话 Tel:" value="15821415582" />

              <div className="mt-3 text-[#4A5568]">{'[安全邮箱 SECURE MAIL]'}</div>
              <CopyableLine label="邮箱 Mail:" value="840870028@qq.com" />

              <div className="mt-3 text-[#4A5568]">{'[学术节点 ACADEMIC NODE]'}</div>
              <div><span className="text-[#4A5568]">院校 Inst: </span><span className="text-[#8B95A5]">上海第二工业大学</span></div>
              <div><span className="text-[#4A5568]">院系 Dept: </span><span className="text-[#8B95A5]">智能科学与技术</span></div>

              <div className="mt-6 whitespace-pre-line">
                <br />
                {'> 连接已建立 Connection established.'}
                <br />
                {'> 等待传输 Awaiting transmission...'}
              </div>
            </div>
          )}
        </TerminalWindow>

        {/* Action Buttons */}
        <div
          className="flex items-center justify-center gap-4 mt-8"
          style={{
            opacity: buttonsVisible ? 1 : 0,
            transform: buttonsVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <button
            onClick={handleCopyEmail}
            className="px-8 py-3 rounded font-mono text-xs uppercase tracking-[0.08em] transition-all duration-200 hover:scale-[1.02]"
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #00D4FF',
              color: '#00D4FF',
              boxShadow: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 212, 255, 0.08)'
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.4), 0 0 60px rgba(0, 212, 255, 0.15)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            复制邮箱 Copy Email
          </button>
          <button
            onClick={handleCopyPhone}
            className="px-8 py-3 rounded font-mono text-xs uppercase tracking-[0.08em] transition-all duration-200 hover:scale-[1.02]"
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #7B61FF',
              color: '#7B61FF',
              boxShadow: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(123, 97, 255, 0.08)'
              e.currentTarget.style.boxShadow = '0 0 20px rgba(123, 97, 255, 0.4), 0 0 60px rgba(123, 97, 255, 0.15)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            复制电话 Copy Phone
          </button>
        </div>

        {/* Closing Message */}
        <div
          className="flex flex-col items-center mt-12"
          style={{
            opacity: closingVisible ? 1 : 0,
            transition: 'opacity 0.5s ease 0.5s',
          }}
        >
          <span className="font-mono text-xs tracking-[0.08em] text-[#4A5568] mb-4">
            // 传输结束 END OF TRANSMISSION //
          </span>
          <div className="w-[200px] h-[1px] gradient-rainbow" />
        </div>
      </div>
    </section>
  )
}
