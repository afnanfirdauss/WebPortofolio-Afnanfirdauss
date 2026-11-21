import { useEffect, useRef, useState } from 'react'

export default function Preloader({ onFinish, labels }) {
  const numberRef = useRef(null)
  const barRef = useRef(null)
  const percentRef = useRef(null)
  const statusRef = useRef(null)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const duration = 2200
    const intervalTime = 16
    const steps = Math.ceil(duration / intervalTime)
    const timers = []
    let current = 0
    let lastValue = -1

    const interval = setInterval(() => {
      current += 1
      const t = Math.min(current / steps, 1)
      // smoothstep: mulai pelan, cepat di tengah, pelan lagi di akhir
      const eased = t * t * (3 - 2 * t)
      const value = Math.round(eased * 100)

      if (value !== lastValue) {
        lastValue = value

        if (numberRef.current) {
          numberRef.current.textContent = String(value).padStart(3, '0')
        }
        if (percentRef.current) {
          percentRef.current.textContent = `${value}%`
        }
        if (barRef.current) {
          barRef.current.style.width = `${value}%`
        }
      }

      if (t >= 1) {
        clearInterval(interval)
        if (statusRef.current) {
          statusRef.current.textContent = labels.ready
        }
        timers.push(setTimeout(() => setExiting(true), 240))
        timers.push(setTimeout(onFinish, 1160))
      }
    }, intervalTime)

    return () => {
      clearInterval(interval)
      timers.forEach(clearTimeout)
    }
  }, [labels.ready, onFinish])

  return (
    <div
      className={`preloader${exiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`${labels.loading} 0%`}
    >
      <div className="preloader-inner">
        <div className="preloader-top">
          <span>AFNAN FIRDAUS</span>
          <span>{labels.right}</span>
        </div>

        <div className="preloader-count">
          <b ref={numberRef}>000</b>
          <span>%</span>
        </div>

        <div className="preloader-bar-row">
          <div className="preloader-bar">
            <i ref={barRef} />
          </div>
          <span className="preloader-percent" ref={percentRef}>
            0%
          </span>
        </div>

        <div className="preloader-bottom">
          <span>{labels.loading}</span>
          <span ref={statusRef}>{labels.preparing}</span>
        </div>
      </div>
    </div>
  )
}
