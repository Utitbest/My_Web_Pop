"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: ReactNode
  className?: string
  hoverEffect?: boolean
}

export function GlassCard({ children, className = "", hoverEffect = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-border/50 bg-card/30 backdrop-blur-xl overflow-hidden transition-all duration-300",
        hoverEffect &&
          "hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_40px_-20px_oklch(0.75_0.18_195/0.3)]",
        className,
      )}
      data-hover
    >
      {children}
    </div>
  )
}
