"use client"

import { useEffect, useState } from "react"

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let ticking = false

    const update = () => {
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - doc.clientHeight)
      const next = Math.min(1, Math.max(0, doc.scrollTop / max))
      setProgress(next)
      ticking = false
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div className="fixed left-0 right-0 top-0 z-[70] h-[2px] bg-transparent">
      <div
        className="h-full origin-left bg-[linear-gradient(90deg,rgba(59,130,246,0.95),rgba(239,68,68,0.9))]"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </div>
  )
}
