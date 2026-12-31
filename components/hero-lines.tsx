'use client'

import { useEffect, useRef } from 'react'

type HeroLinesProps = {
  placement?: 'top' | 'bottom'
  className?: string
}

export function HeroLines({ placement = 'top', className }: HeroLinesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
    const startedAt = performance.now()
    let frame = 0
    let width = 0
    let height = 0
    let visible = true
    let lastDraw = 0

    const draw = (elapsed: number) => {
      if (!width || !height) return
      const phase = elapsed / 1000 * 0.16 + pointer.x * 0.45
      const shift = pointer.y * 14

      context.clearRect(0, 0, width, height)
      context.lineWidth = 1

      const rows = Math.max(18, Math.round(height / 26))
      const gap = (height + 160) / (rows - 1)
      const step = Math.max(12, width / 80)

      for (let row = 0; row < rows; row++) {
        const depth = placement === 'bottom' ? rows - row : row
        const envelope = 0.42 + 0.58 * Math.sin(depth * 0.52 + phase * 1.1)
        const amplitude = (placement === 'bottom' ? 22 : 30) * envelope
        const baseY = placement === 'bottom' ? height + 70 - row * gap : -70 + row * gap
        const drift = depth * 0.33

        context.beginPath()
        for (let x = -step; x <= width + step; x += step) {
          const u = x / Math.max(1, width)
          const y =
            baseY +
            shift +
            amplitude * Math.sin(u * 4.1 + phase + drift) +
            amplitude * 0.42 * Math.sin(u * 8.7 - phase * 0.7 + drift * 0.6 + 1.4) +
            amplitude * 0.16 * Math.sin(u * 15.3 + phase * 1.3 + depth)
          if (x === -step) context.moveTo(x, y)
          else context.lineTo(x, y)
        }

        const highlight = row % 5 === 0
        const alpha = highlight ? 0.16 : 0.05 + 0.05 * (0.5 + 0.5 * envelope)
        context.strokeStyle = highlight ? `rgba(235, 214, 163, ${alpha})` : `rgba(201, 148, 86, ${alpha})`
        context.stroke()
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(reduceMotion ? 0 : performance.now() - startedAt)
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (!visible || now - lastDraw < 32) return
      lastDraw = now
      pointer.x += (pointer.targetX - pointer.x) * 0.05
      pointer.y += (pointer.targetY - pointer.y) * 0.05
      draw(now - startedAt)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    resize()

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible = entry.isIntersecting
      },
      { rootMargin: '120px' },
    )
    intersectionObserver.observe(canvas)

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1
      pointer.targetY = (event.clientY / window.innerHeight) * 2 - 1
    }

    if (!reduceMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      frame = requestAnimationFrame(loop)
    }

    return () => {
      if (frame) cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [placement])

  return <canvas ref={canvasRef} aria-hidden className={className} />
}
