"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const techIcons = [
  { name: "React", color: "#61DAFB" },
  { name: "JS", color: "#F7DF1E" },
  { name: "TS", color: "#3178C6" },
  { name: "Node", color: "#339933" },
  { name: "HTML", color: "#E34F26" },
  { name: "CSS", color: "#1572B6" },
  { name: "Git", color: "#F05032" },
  { name: "Next", color: "#00D9FF" },
  { name: "Tail", color: "#06B6D4" },
  { name: "Py", color: "#3776AB" },
]

interface FloatingIcon {
  id: number
  name: string
  color: string
  x: number
  y: number
  scale: number
  opacity: number
  duration: number
  delay: number
  xOffset: number
  yOffset: number
}

export function FloatingTechIcons() {
  const [icons, setIcons] = useState<FloatingIcon[]>([])

  useEffect(() => {
    const generated = techIcons.map((icon, i) => ({
      id: i,
      name: icon.name,
      color: icon.color,
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: 0.6 + Math.random() * 0.6,
      opacity: 0.15 + Math.random() * 0.2,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 5,
      xOffset: (Math.random() - 0.5) * 200,
      yOffset: (Math.random() - 0.5) * 200,
    }))
    setIcons(generated)
  }, [])

  if (icons.length === 0) return null

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
      {icons.map((icon) => (
        <motion.div
          key={icon.id}
          className="absolute flex items-center justify-center font-mono font-bold text-xs"
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
            color: icon.color,
            opacity: icon.opacity,
            scale: icon.scale,
            filter: "blur(0.5px)",
            textShadow: `0 0 10px ${icon.color}40`,
          }}
          animate={{
            x: [0, icon.xOffset, 0],
            y: [0, icon.yOffset, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: icon.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: icon.delay,
          }}
        >
          <span className="select-none">{icon.name}</span>
        </motion.div>
      ))}
    </div>
  )
}
