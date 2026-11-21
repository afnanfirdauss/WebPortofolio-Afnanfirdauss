import { useEffect, useState } from 'react'

export default function RotatingText({ prefix, words }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!words.length) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [words.length])

  return (
    <p className="hero-rot" data-reveal style={{ '--delay': '270ms' }}>
      <span>{prefix}</span>
      <b key={words[index]}>{words[index]}</b>
      <span className="rot-caret" aria-hidden="true" />
    </p>
  )
}
