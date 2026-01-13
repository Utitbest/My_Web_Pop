"use client"

import dynamic from "next/dynamic"

const CustomCursor = dynamic(
  () => import("@/components/custom-cursor").then((mod) => mod.CustomCursor),
  { ssr: false }
)
const FloatingOrbs = dynamic(
  () => import("@/components/floating-orbs").then((mod) => mod.FloatingOrbs),
  { ssr: false }
)

export function Interactive() {
  return (
    <>
      <CustomCursor />
      <FloatingOrbs />
    </>
  )
}
