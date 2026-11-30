import { useEffect, useRef } from 'react'
import portrait from '../assets/afnan.jpeg'

const SETTINGS = {
  fill: 0.94,
  hoverRadius: 0.17,
  push: 2.6,
  spring: 0.055,
  damping: 0.84,
  grow: 0.9,
  breathe: 0.07,
  introMs: 1600,
  burst: 16,
}

/**
 * A locally sampled halftone portrait with springy dots that scatter around
 * the pointer and ripple on click. No extra network requests are made.
 */
export default function DotPortrait({ theme = 'dark' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const light = theme === 'light'
    const color = light ? '10, 10, 10' : '255, 255, 255'
    const image = new Image()

    let dots = []
    let ripples = []
    let width = 1
    let height = 1
    let dpr = 1
    let frame = 0
    let resizeTimer = 0
    let startedAt = performance.now()
    let lastTime = performance.now()
    let visible = true
    const pointer = { x: -9999, y: -9999, active: false }

    const buildDots = () => {
      const rect = wrap.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (!image.complete || !image.naturalWidth) return

      const offscreen = document.createElement('canvas')
      offscreen.width = Math.round(width)
      offscreen.height = Math.round(height)
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true })
      if (!offCtx) return

      const imageRatio = image.naturalWidth / image.naturalHeight
      const targetRatio = offscreen.width / offscreen.height
      let sx = 0
      let sy = 0
      let sw = image.naturalWidth
      let sh = image.naturalHeight

      if (imageRatio > targetRatio) {
        sw = image.naturalHeight * targetRatio
        sx = (image.naturalWidth - sw) / 2
      } else {
        sh = image.naturalWidth / targetRatio
        sy = (image.naturalHeight - sh) / 2
      }

      offCtx.drawImage(
        image,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        offscreen.width,
        offscreen.height,
      )

      const pixels = offCtx.getImageData(0, 0, offscreen.width, offscreen.height).data
      const step = Math.max(5, Math.round(width / 82))
      const next = []

      for (let y = step / 2; y < offscreen.height; y += step) {
        for (let x = step / 2; x < offscreen.width; x += step) {
          const px = Math.min(offscreen.width - 1, Math.floor(x))
          const py = Math.min(offscreen.height - 1, Math.floor(y))
          const index = (py * offscreen.width + px) * 4
          const luminance =
            (pixels[index] * 0.299 +
              pixels[index + 1] * 0.587 +
              pixels[index + 2] * 0.114) /
            255
          const level = light ? 1 - luminance : luminance
          if (level < 0.045) continue

          next.push({
            bx: x,
            by: y,
            x,
            y,
            vx: 0,
            vy: 0,
            level,
            radius: step * 0.5,
            delay: Math.random() * 0.35,
          })
        }
      }

      dots = next
      startedAt = performance.now()
    }

    const drawRipples = (now) => {
      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index]
        const progress = (now - ripple.time) / 900
        if (progress >= 1) {
          ripples.splice(index, 1)
          continue
        }

        const eased = 1 - (1 - progress) ** 3
        ctx.globalAlpha = (1 - progress) * 0.5
        ctx.strokeStyle = `rgb(${color})`
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.arc(ripple.x, ripple.y, ripple.target * eased, 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    const animate = (now) => {
      frame = requestAnimationFrame(animate)
      if (!visible || !dots.length) return

      const delta = Math.min(2.2, (now - lastTime) / 16.67 || 1)
      lastTime = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = `rgba(${color}, 0.9)`

      const hoverRadius = height * SETTINGS.hoverRadius
      const hoverRadiusSq = hoverRadius * hoverRadius
      const damping = SETTINGS.damping ** delta
      const spring = SETTINGS.spring * delta
      const intro = Math.min(1, (now - startedAt) / SETTINGS.introMs)

      ctx.beginPath()

      for (const dot of dots) {
        let enter = 1
        if (intro < 1) {
          const local = Math.max(
            0,
            Math.min(1, (intro - dot.delay) / (1 - dot.delay + 0.0001)),
          )
          if (local <= 0) continue
          enter = 1 - (1 - local) ** 3
        }

        let vx = dot.vx + (dot.bx - dot.x) * spring
        let vy = dot.vy + (dot.by - dot.y) * spring
        let grow = 0

        if (pointer.active) {
          const dx = dot.x - pointer.x
          const dy = dot.y - pointer.y
          const distanceSq = dx * dx + dy * dy

          if (distanceSq < hoverRadiusSq) {
            const distance = Math.sqrt(distanceSq) + 0.001
            const strength = 1 - distance / hoverRadius
            const force = strength * strength * SETTINGS.push * delta
            vx += (dx / distance) * force
            vy += (dy / distance) * force
            grow = strength
          }
        }

        dot.vx = vx * damping
        dot.vy = vy * damping
        dot.x += dot.vx * delta
        dot.y += dot.vy * delta

        const breathe =
          Math.sin(now / 1000 * 1.6 + dot.bx * 0.09 + dot.by * 0.07) *
          SETTINGS.breathe
        const radius =
          dot.radius *
          (0.05 + 0.95 * dot.level) *
          (1 + breathe + grow * SETTINGS.grow) *
          enter

        if (radius < 0.15) continue
        ctx.moveTo(dot.x + radius, dot.y)
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2)
      }

      ctx.fill()
      drawRipples(now)
    }

    const updatePointer = (event) => {
      const rect = wrap.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
    }

    const deactivatePointer = () => {
      pointer.active = false
      pointer.x = -9999
      pointer.y = -9999
    }

    const onPointerDown = (event) => {
      updatePointer(event)

      const hoverRadius = height * SETTINGS.hoverRadius
      const edgeDistance = Math.min(
        pointer.x,
        width - pointer.x,
        pointer.y,
        height - pointer.y,
      )
      const target = Math.min(hoverRadius * 2.4, edgeDistance * 0.9)
      if (target >= hoverRadius * 0.35) {
        ripples.push({ x: pointer.x, y: pointer.y, target, time: performance.now() })
      }

      const burstRadius = hoverRadius * 2.4
      for (const dot of dots) {
        const dx = dot.x - pointer.x
        const dy = dot.y - pointer.y
        const distance = Math.hypot(dx, dy)
        if (distance < burstRadius && distance > 0.01) {
          const force =
            ((1 - distance / burstRadius) ** 2) *
            SETTINGS.burst *
            (0.6 + Math.random() * 0.8)
          dot.vx += (dx / distance) * force
          dot.vy += (dy / distance) * force
        }
      }
    }

    const onPointerUp = (event) => {
      if (event.pointerType !== 'mouse') deactivatePointer()
    }

    const scheduleBuild = () => {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(buildDots, 60)
    }

    image.onload = buildDots
    image.src = portrait
    if (image.complete && image.naturalWidth) buildDots()

    wrap.addEventListener('pointermove', updatePointer)
    wrap.addEventListener('pointerdown', onPointerDown)
    wrap.addEventListener('pointerleave', deactivatePointer)
    wrap.addEventListener('pointercancel', deactivatePointer)
    wrap.addEventListener('pointerup', onPointerUp)

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleBuild) : null
    if (resizeObserver) resizeObserver.observe(wrap)
    else window.addEventListener('resize', scheduleBuild)

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              const wasVisible = visible
              visible = entry.isIntersecting
              if (visible && !wasVisible) {
                startedAt = performance.now() - SETTINGS.introMs
                lastTime = performance.now()
              }
            },
            { threshold: 0.01 },
          )
        : null
    if (intersectionObserver) intersectionObserver.observe(wrap)

    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(resizeTimer)
      image.onload = null
      wrap.removeEventListener('pointermove', updatePointer)
      wrap.removeEventListener('pointerdown', onPointerDown)
      wrap.removeEventListener('pointerleave', deactivatePointer)
      wrap.removeEventListener('pointercancel', deactivatePointer)
      wrap.removeEventListener('pointerup', onPointerUp)
      if (resizeObserver) resizeObserver.disconnect()
      else window.removeEventListener('resize', scheduleBuild)
      if (intersectionObserver) intersectionObserver.disconnect()
    }
  }, [theme])

  return (
    <div
      className="dot-portrait"
      ref={wrapRef}
      role="img"
      aria-label="Potret interaktif Muhamad Afnan Firdaus"
    >
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  )
}
