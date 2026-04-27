"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowUp, MessageCircle } from "lucide-react"

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  if (!isVisible) return null

  return (
    <>
      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-8 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#22c55e] text-white shadow-lg transition-transform hover:scale-[1.05] active:scale-[0.98]"
        aria-label="Konsultasi via WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
      <Button
        onClick={scrollToTop}
        size="icon"
        className="fixed bottom-8 right-8 z-50 rounded-full shadow-lg transition-transform hover:scale-[1.05] active:scale-[0.98]"
        aria-label="Kembali ke atas"
      >
        <ArrowUp className="w-4 h-4" />
      </Button>
    </>
  )
}
