"use client"

import { useEffect, useState, memo } from "react"

export const FloatingOrbs = memo(function FloatingOrbs() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mediaQuery.matches)

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [])

  if (prefersReducedMotion) {
    return (
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, oklch(0.75 0.18 195 / 0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
            top: "15%",
            left: "60%",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, oklch(0.65 0.22 300 / 0.08) 0%, transparent 70%)",
            filter: "blur(50px)",
            top: "55%",
            left: "15%",
          }}
        />
      </div>
    )
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div
        className="absolute w-[500px] h-[500px] rounded-full animate-float-slow"
        style={{
          background: "radial-gradient(circle, oklch(0.75 0.18 195 / 0.1) 0%, transparent 70%)",
          filter: "blur(60px)",
          top: "15%",
          left: "60%",
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full animate-float-slower"
        style={{
          background: "radial-gradient(circle, oklch(0.65 0.22 300 / 0.08) 0%, transparent 70%)",
          filter: "blur(50px)",
          top: "55%",
          left: "15%",
        }}
      />
    </div>
  )
})
