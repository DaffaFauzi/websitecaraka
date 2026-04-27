"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function StickyConsultCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-8 left-4 z-50 sm:left-6">
      <div className="relative overflow-hidden rounded-2xl border bg-background/70 backdrop-blur-xl elev-1">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(59,130,246,0.22),transparent_55%)]" />
        <div className="flex items-center gap-3 px-3 py-3">
          <div className="hidden sm:block">
            <div className="text-xs font-semibold text-foreground">Butuh konsultasi cepat?</div>
            <div className="text-[11px] text-muted-foreground">Respons cepat untuk kebutuhan proteksi.</div>
          </div>
          <Button asChild size="sm" variant="gradient" className="h-9 px-4">
            <Link href="/layanan/konsultasi">
              Konsultasi Gratis
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
