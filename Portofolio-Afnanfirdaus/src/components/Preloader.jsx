import { useEffect, useRef, useState } from 'react'

const COLUMN_COUNT = 6
const REVEAL_MS = 320 + 800 + (COLUMN_COUNT - 1) * 65 + 120

export default function Preloader({ label }) {
  const [phase, setPhase] = useState(() =>
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('ld')
      ? 'loading'
      : 'done',
  )
  const [progress, setProgress] = useState(0)
  const barRef = useRef(null)

  useEffect(() => {
    if (phase === 'done') {
      document.documentElement.classList.add('hero-ready')
    }
  }, [phase])

  useEffect(() => {
    if (phase === 'done') return undefined

    const root = document.documentElement
    root.classList.add('ld')

    let raf = 0
    let finishTimer = 0
    let revealTimer = 0
    let failsafe = 0
    let finished = false
    let loaded = document.readyState === 'complete'
    const startedAt = performance.now()

    const setBar = (value) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${value})`
      }
    }

    const onLoad = () => {
      loaded = true
    }
    window.addEventListener('load', onLoad)

    const reveal = () => {
      const finishTimerId = window.setTimeout(() => {
        setPhase('reveal')

        revealTimer = window.setTimeout(() => {
          root.classList.remove('ld')
          root.classList.add('hero-ready')
          setPhase('done')
        }, REVEAL_MS)
      }, 280)

      finishTimer = finishTimerId
    }

    const finish = () => {
      if (finished) return
      finished = true
      cancelAnimationFrame(raf)
      setProgress(100)
      setBar(1)
      reveal()
    }

    const tick = () => {
      if (finished) return

      const elapsed = performance.now() - startedAt
      const eased = 1 - (1 - Math.min(1, elapsed / 1600)) ** 3
      const value = Math.min(eased, loaded ? 1 : 0.92)

      setProgress(Math.round(value * 100))
      setBar(value)

      if (value >= 1 || elapsed > 7000) finish()
      else raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    failsafe = window.setTimeout(finish, 12000)

    return () => {
      finished = true
      cancelAnimationFrame(raf)
      clearTimeout(finishTimer)
      clearTimeout(revealTimer)
      clearTimeout(failsafe)
      window.removeEventListener('load', onLoad)
      root.classList.remove('ld')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (phase === 'done') return null

  return (
    <div className={`loader${phase === 'reveal' ? ' reveal' : ''}`} aria-hidden="true">
      <div className="ld-cols">
        {Array.from({ length: COLUMN_COUNT }, (_, index) => (
          <i key={index} style={{ '--i': index }} />
        ))}
      </div>

      <div className="ld-content">
        <b className="ld-name">
          AFNAN<span>/DEV</span>
        </b>
      </div>

      <div className="ld-meta">
        <span>{label}</span>
        <b>
          {progress}
          <small>%</small>
        </b>
      </div>

      <div className="ld-bar">
        <i ref={barRef} />
      </div>
    </div>
  )
}
