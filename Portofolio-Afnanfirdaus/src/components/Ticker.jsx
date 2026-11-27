import { useEffect, useRef } from 'react'
import { stack } from '../stack'
import TechIcon from './TechIcon'

export default function Ticker({ t }) {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track || typeof IntersectionObserver === 'undefined') return undefined

    let position = 0
    let direction = -1
    let velocity = 0
    let lastScroll = window.scrollY
    let frame = 0
    let paused = false

    const onScroll = () => {
      const delta = window.scrollY - lastScroll
      lastScroll = window.scrollY
      velocity = Math.max(-40, Math.min(40, delta))
      if (delta) direction = delta > 0 ? -1 : 1
    }

    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (paused) return

      velocity *= 0.92
      position += direction * (0.7 + Math.abs(velocity) * 0.35)

      const half = track.scrollWidth / 2
      if (position <= -half) position += half
      if (position > 0) position -= half

      track.style.transform = `translate3d(${position}px,0,0)`
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        paused = !entry.isIntersecting
        lastScroll = window.scrollY
      },
      { rootMargin: '120px' },
    )

    observer.observe(track)
    window.addEventListener('scroll', onScroll, { passive: true })
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div className="ticker" aria-label={t.skills.stack}>
      <div className="ticker-track" ref={trackRef}>
        {stack.map((item) => (
          <span key={item}>
            <TechIcon tech={item} size={22} />
            {item}
          </span>
        ))}
        {stack.map((item) => (
          <span key={`copy-${item}`} aria-hidden="true">
            <TechIcon tech={item} size={22} />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
