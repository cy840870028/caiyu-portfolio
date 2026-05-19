import { useState, useEffect, useCallback, useRef } from 'react'

interface UseTypingOptions {
  speed?: number
  startDelay?: number
  onComplete?: () => void
  enabled?: boolean
}

export function useTyping(
  text: string,
  options: UseTypingOptions = {}
) {
  const { speed = 30, startDelay = 0, onComplete, enabled = true } = options
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const indexRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const start = useCallback(() => {
    indexRef.current = 0
    setDisplayed('')
    setDone(false)

    if (timerRef.current) clearTimeout(timerRef.current)

    timerRef.current = setTimeout(() => {
      const typeNext = () => {
        if (indexRef.current < text.length) {
          indexRef.current++
          setDisplayed(text.slice(0, indexRef.current))
          timerRef.current = setTimeout(typeNext, speed)
        } else {
          setDone(true)
          onComplete?.()
        }
      }
      typeNext()
    }, startDelay)
  }, [text, speed, startDelay, onComplete])

  useEffect(() => {
    if (enabled) {
      start()
    } else {
      setDisplayed('')
      setDone(false)
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [enabled, start])

  return { displayed, done, start }
}

export function useTypingSequence(
  lines: string[],
  options: {
    speed?: number
    lineDelay?: number
    onComplete?: () => void
    enabled?: boolean
  } = {}
) {
  const { speed = 20, lineDelay = 300, onComplete, enabled = true } = options
  const [displayedLines, setDisplayedLines] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [done, setDone] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!enabled) {
      setDisplayedLines([])
      setCurrentLine(0)
      setDone(false)
      return
    }

    setDisplayedLines([])
    setCurrentLine(0)
    setDone(false)

    const typeLine = (lineIndex: number) => {
      if (lineIndex >= lines.length) {
        setDone(true)
        onComplete?.()
        return
      }

      let charIndex = 0
      const text = lines[lineIndex]

      const typeChar = () => {
        if (charIndex <= text.length) {
          charIndex++
          setDisplayedLines((prev) => {
            const next = [...prev]
            next[lineIndex] = text.slice(0, charIndex)
            return next
          })
          timerRef.current = setTimeout(typeChar, speed)
        } else {
          timerRef.current = setTimeout(() => {
            setCurrentLine(lineIndex + 1)
            typeLine(lineIndex + 1)
          }, lineDelay)
        }
      }

      typeChar()
    }

    timerRef.current = setTimeout(() => {
      typeLine(0)
    }, 300)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [enabled, lines, speed, lineDelay, onComplete])

  return { displayedLines, currentLine, done }
}
