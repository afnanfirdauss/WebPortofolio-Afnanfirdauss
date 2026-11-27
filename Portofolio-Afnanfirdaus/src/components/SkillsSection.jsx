import { useEffect, useRef, useState } from 'react'
import { stack } from '../stack'
import TechIcon from './TechIcon'

export default function SkillsSection({ lang, t }) {
  const cloudRef = useRef(null)
  const rippleId = useRef(0)
  const timers = useRef([])
  const [ripples, setRipples] = useState([])

  const hoverHint = lang === 'id' ? 'Dekatkan kursor ke skill' : 'Hover a skill'
  const tapHint = lang === 'id' ? 'Ketuk skill untuk mencoba' : 'Tap a skill to try'
  const [hint, setHint] = useState(hoverHint)

  useEffect(() => {
    if (!window.matchMedia) return undefined

    const query = window.matchMedia('(hover: none)')
    const updateHint = () => setHint(query.matches ? tapHint : hoverHint)
    updateHint()
    query.addEventListener?.('change', updateHint)
    return () => query.removeEventListener?.('change', updateHint)
  }, [hoverHint, tapHint])

  useEffect(() => {
    const cloud = cloudRef.current
    if (!cloud) return undefined

    const buttons = Array.from(cloud.querySelectorAll('button'))

    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return

      buttons.forEach((button) => {
        const rect = button.getBoundingClientRect()
        const dx = event.clientX - (rect.left + rect.width / 2)
        const dy = event.clientY - (rect.top + rect.height / 2)
        const distance = Math.hypot(dx, dy)

        if (distance < 130 && distance > 0) {
          const strength = (1 - distance / 130) * 26
          button.style.setProperty('--tx', `${(-dx / distance) * strength}px`)
          button.style.setProperty('--ty', `${(-dy / distance) * strength}px`)
        } else {
          button.style.setProperty('--tx', '0px')
          button.style.setProperty('--ty', '0px')
        }
      })
    }

    const onLeave = () => {
      buttons.forEach((button) => {
        button.style.setProperty('--tx', '0px')
        button.style.setProperty('--ty', '0px')
      })
    }

    cloud.addEventListener('pointermove', onMove)
    cloud.addEventListener('pointerleave', onLeave)

    return () => {
      cloud.removeEventListener('pointermove', onMove)
      cloud.removeEventListener('pointerleave', onLeave)
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
  }, [])

  const onCloudClick = (event) => {
    const button = event.target.closest('button')
    const cloud = cloudRef.current
    if (!button || !cloud) return

    const rect = cloud.getBoundingClientRect()
    const id = ++rippleId.current

    setRipples((current) => [
      ...current,
      { id, x: event.clientX - rect.left, y: event.clientY - rect.top },
    ])

    button.classList.add('pop')
    timers.current.push(
      setTimeout(() => button.classList.remove('pop'), 500),
      setTimeout(() => setRipples((current) => current.filter((item) => item.id !== id)), 800),
    )
  }

  return (
    <section className="sec skills" id="skills">
      <div className="sec-wrap">
        <div className="section-kicker" data-reveal>
          <span>04</span> / {t.skills.kicker}
        </div>

        <div className="section-heading" data-reveal>
          <h2>
            {t.skills.h2a} <em>{t.skills.h2em}</em>
          </h2>
        </div>

        <div className="skills-layout">
          <div
            className="cloud"
            ref={cloudRef}
            data-reveal
            onClick={onCloudClick}
            aria-label={t.skills.stack}
          >
            <p className="cloud-hint" aria-hidden="true">
              {hint}
            </p>

            {stack.map((item) => (
              <button key={item} type="button" title={item} aria-label={item}>
                <TechIcon tech={item} size={30} />
              </button>
            ))}

            {ripples.map((ripple) => (
              <i className="rp" key={ripple.id} style={{ left: ripple.x, top: ripple.y }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
