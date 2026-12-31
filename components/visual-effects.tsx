'use client'

import { useEffect } from 'react'

export function VisualEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = []
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canObserve = typeof IntersectionObserver !== 'undefined'

    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (reduceMotion || !canObserve) {
      revealElements.forEach((element) => {
        element.dataset.revealed = 'true'
      })
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            ;(entry.target as HTMLElement).dataset.revealed = 'true'
            revealObserver.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      )
      revealElements.forEach((element) => revealObserver.observe(element))
      cleanups.push(() => revealObserver.disconnect())
    }

    const steps = document.querySelectorAll<HTMLElement>('[data-step]')
    if (reduceMotion || !canObserve) {
      steps.forEach((element) => {
        element.dataset.lit = 'true'
      })
    } else {
      const stepObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            ;(entry.target as HTMLElement).dataset.lit = 'true'
            stepObserver.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -28% 0px', threshold: 0.35 },
      )
      steps.forEach((element) => stepObserver.observe(element))
      cleanups.push(() => stepObserver.disconnect())
    }

    const header = document.querySelector<HTMLElement>('[data-site-header]')
    if (header) {
      const syncHeader = () => header.setAttribute('data-scrolled', String(window.scrollY > 8))
      syncHeader()
      window.addEventListener('scroll', syncHeader, { passive: true })
      cleanups.push(() => window.removeEventListener('scroll', syncHeader))
    }

    if (!reduceMotion) {
      let frame = 0
      let active: HTMLElement | null = null
      let nextX = 0
      let nextY = 0

      const applySpotlight = () => {
        frame = 0
        if (!active) return
        active.style.setProperty('--spot-x', `${nextX}px`)
        active.style.setProperty('--spot-y', `${nextY}px`)
      }

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return

        const target =
          event.target instanceof Element
            ? event.target.closest<HTMLElement>('[data-spotlight]')
            : null

        if (target === active) {
          if (!active) return
        } else {
          active = target
          if (!active) return
        }

        const rect = active.getBoundingClientRect()
        nextX = event.clientX - rect.left
        nextY = event.clientY - rect.top
        if (!frame) frame = requestAnimationFrame(applySpotlight)
      }

      document.addEventListener('pointermove', onPointerMove, { passive: true })
      cleanups.push(() => {
        document.removeEventListener('pointermove', onPointerMove)
        if (frame) cancelAnimationFrame(frame)
      })
    }

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  return null
}
