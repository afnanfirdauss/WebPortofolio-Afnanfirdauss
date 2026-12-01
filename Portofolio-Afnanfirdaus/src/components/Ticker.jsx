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
    let targetDirection = -1
    let velocity = 0
    let lastScroll = window.scrollY
    let frame = 0
    let paused = false

    const onScroll = () => {
      const delta = window.scrollY - lastScroll
      lastScroll = window.scrollY
      velocity = Math.max(-40, Math.min(40, delta))
      if (delta) targetDirection = delta > 0 ? -1 : 1
    }

    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (paused) return

      direction += (targetDirection - direction) * 0.12
      velocity *= 0.92
      position += direction * (0.7 + Math.abs(velocity) * 0.35)

      // Both groups are identical, so one group width is exactly one loop.
      const half = track.firstElementChild?.offsetWidth || 0
      if (half > 0) {
        while (position <= -half) position += half
        while (position > 0) position -= half
      }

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

  const items = stack.map((item) => (
    <span key={item}>
      <TechIcon tech={item} size={22} />
      {item}
    </span>
  ))

  return (
    <div className="ticker" aria-label={t.skills.stack}>
      <div className="ticker-track" ref={trackRef}>
        <div className="ticker-group">{items}</div>
        <div className="ticker-group" aria-hidden="true">
          {items}
        </div>
      </div>
    </div>
  )
}
