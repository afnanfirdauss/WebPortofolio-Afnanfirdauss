import { useEffect, useRef } from 'react'

const INTERACTIVE =
  'a, button, input, select, textarea, summary, label, [role="button"], .project-card, .cert-card'

export default function Cursor() {
  const spotRef = useRef(null)
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    if (typeof window.matchMedia === 'function') {
      if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return undefined
    }

    const spot = spotRef.current
    const ring = ringRef.current
    const dot = dotRef.current
    if (!spot || !ring || !dot) return undefined

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const target = { x: window.innerWidth / 2, y: -400 }
    const follow = { x: target.x, y: target.y }
    let active = false
    let frame = 0
    const label = ring.firstElementChild

    const onMove = (event) => {
      target.x = event.clientX
      target.y = event.clientY

      if (!active) {
        active = true
        follow.x = target.x
        follow.y = target.y
        ring.classList.add('on')
        dot.classList.add('on')
      }
    }

    const onLeave = () => {
      active = false
      ring.classList.remove('on')
      dot.classList.remove('on')
    }

    const onOver = (event) => {
      const element = event.target instanceof Element ? event.target : null
      if (!element) return

      const labelled = element.closest('[data-cur]')
      if (labelled) {
        ring.classList.add('v')
        ring.classList.remove('h')
        if (label) label.textContent = labelled.getAttribute('data-cur') || ''
        return
      }

      ring.classList.remove('v')
      ring.classList.toggle('h', Boolean(element.closest(INTERACTIVE)))
    }

    const onDown = () => ring.classList.add('dn')
    const onUp = () => ring.classList.remove('dn')

    const animate = () => {
      frame = requestAnimationFrame(animate)

      spot.style.transform = `translate3d(${target.x - 260}px,${target.y - 260}px,0)`
      spot.style.backgroundPosition = `${260 - target.x}px ${260 - target.y}px`

      follow.x += (target.x - follow.x) * (reduceMotion ? 1 : 0.2)
      follow.y += (target.y - follow.y) * (reduceMotion ? 1 : 0.2)

      ring.style.transform = `translate3d(${follow.x}px,${follow.y}px,0) scale(var(--cur-scale,1))`
      dot.style.transform = `translate3d(${target.x}px,${target.y}px,0)`
    }

    frame = requestAnimationFrame(animate)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerup', onUp)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerup', onUp)
    }
  }, [])

  return (
    <>
      <div className="spot" ref={spotRef} aria-hidden="true" />
      <div className="cur" ref={ringRef} aria-hidden="true">
        <span />
      </div>
      <div className="cur-d" ref={dotRef} aria-hidden="true" />
    </>
  )
}
