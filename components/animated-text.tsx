"use client"

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
}

export function AnimatedText({ text, className = "", delay = 0 }: AnimatedTextProps) {
  return (
    <span className={`inline-block animate-fade-in-up ${className}`} style={{ animationDelay: `${delay}s` }}>
      {text}
    </span>
  )
}
