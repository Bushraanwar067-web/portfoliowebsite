import { useEffect, useMemo, useState } from 'react'

export default function Typewriter({ words, speed = 70, pauseMs = 1000 }) {
  const list = useMemo(() => (Array.isArray(words) ? words : [String(words ?? '')]), [words])
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    const word = list[wordIndex] ?? ''

    if (phase === 'typing') {
      if (text.length >= word.length) {
        const t = window.setTimeout(() => setPhase('pausing'), pauseMs)
        return () => window.clearTimeout(t)
      }

      const t = window.setTimeout(() => setText(word.slice(0, text.length + 1)), speed)
      return () => window.clearTimeout(t)
    }

    if (phase === 'pausing') {
      const t = window.setTimeout(() => setPhase('deleting'), pauseMs)
      return () => window.clearTimeout(t)
    }

    if (phase === 'deleting') {
      if (text.length === 0) {
        setWordIndex((i) => (i + 1) % list.length)
        setPhase('typing')
        return undefined
      }

      const t = window.setTimeout(() => setText((s) => s.slice(0, -1)), Math.max(25, speed / 2))
      return () => window.clearTimeout(t)
    }

    return undefined
  }, [list, pauseMs, phase, speed, text, wordIndex])

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>
      <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-brand-500" />
    </span>
  )
}
