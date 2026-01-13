"use client"

import { useEffect, useState, useCallback } from "react"

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mediaQuery.matches)

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    let rafId: number

    const moveCursor = (e: MouseEvent) => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY })
        setIsVisible(true)
      })
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener("mousemove", moveCursor, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("mousemove", moveCursor)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [prefersReducedMotion])

  const handleHoverStart = useCallback((e: Event) => {
    const target = e.target as HTMLElement
    if (target.matches("a, button, [data-hover]") || target.closest("a, button, [data-hover]")) {
      setIsHovering(true)
    }
  }, [])

  const handleHoverEnd = useCallback((e: Event) => {
    const target = e.target as HTMLElement
    if (target.matches("a, button, [data-hover]") || target.closest("a, button, [data-hover]")) {
      setIsHovering(false)
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    document.addEventListener("mouseover", handleHoverStart, { passive: true })
    document.addEventListener("mouseout", handleHoverEnd, { passive: true })

    document.body.style.cursor = "none"

    return () => {
      document.removeEventListener("mouseover", handleHoverStart)
      document.removeEventListener("mouseout", handleHoverEnd)
      document.body.style.cursor = ""
    }
  }, [handleHoverStart, handleHoverEnd, prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <>
      <div
        className="fixed top-0 left-0 pointer-events-none z-9999 mix-blend-difference"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.2s ease",
        }}
      >
        <div
          className="relative -translate-x-1/2 -translate-y-1/2"
          style={{
            transform: `scale(${isHovering ? 2 : 1})`,
            transition: "transform 0.15s ease-out",
          }}
        >
          <div className="w-4 h-4 rounded-full bg-primary" />
        </div>
      </div>
    </>
  )
}
