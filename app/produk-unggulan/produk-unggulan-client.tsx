"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ProdukUnggulanClient() {
  const items = useMemo(
    () => [
      {
        title: "Properti + BI",
        desc: "Proteksi aset utama dan kesinambungan bisnis dengan pendekatan risk survey.",
        tags: ["IAR", "Fire", "BI"],
        img: "/modern-office-building-background.jpg",
      },
      {
        title: "Engineering (CAR/EAR)",
        desc: "Program proyek dengan klausul yang rapi mengikuti kontrak dan risk appetite.",
        tags: ["CAR/EAR", "TPL", "MB"],
        img: "/professional-corporate-website.png",
      },
      {
        title: "Marine Cargo",
        desc: "Proteksi pengiriman yang jelas untuk domestic + international trade.",
        tags: ["ICC(A)", "W2W", "Transit"],
        img: "/modern-ecommerce-interface.png",
      },
      {
        title: "Fleet Kendaraan",
        desc: "Skema proteksi kendaraan operasional dengan monitoring endorsement.",
        tags: ["Comprehensive", "TLO", "Fleet"],
        img: "/inventory-management-dashboard.png",
      },
    ],
    [],
  )

  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const children = Array.from(el.children) as HTMLElement[]
        const mid = el.scrollLeft + el.clientWidth * 0.5
        let best = 0
        let bestDist = Number.POSITIVE_INFINITY
        children.forEach((c, idx) => {
          const center = c.offsetLeft + c.clientWidth * 0.5
          const dist = Math.abs(center - mid)
          if (dist < bestDist) {
            bestDist = dist
            best = idx
          }
        })
        setActiveIndex(best)
      })
    }
    onScroll()
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener("scroll", onScroll)
    }
  }, [])

  const scrollToIndex = (idx: number) => {
    const el = scrollerRef.current
    if (!el) return
    const child = el.children[idx] as HTMLElement | undefined
    if (!child) return
    child.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
  }

  const prev = () => scrollToIndex(Math.max(0, activeIndex - 1))
  const next = () => scrollToIndex(Math.min(items.length - 1, activeIndex + 1))

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Carousel + snap scroll
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Produk Unggulan
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Geser horizontal untuk memilih produk. Snap-scroll menjaga pengalaman tetap premium di mobile dan desktop.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="rounded-full" onClick={prev} aria-label="Sebelumnya">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full" onClick={next} aria-label="Berikutnya">
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button asChild variant="gradient" size="lg" className="h-11 px-6 ml-2">
                <Link href="/konsultasi">
                  Konsultasi Gratis
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div
            ref={scrollerRef}
            className="flex gap-4 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, idx) => (
              <article
                key={item.title}
                className={cn(
                  "snap-center shrink-0 w-[86%] sm:w-[520px] md:w-[620px] rounded-[28px] border bg-background/70 shadow-sm backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl",
                  idx === activeIndex ? "ring-1 ring-primary/20" : "",
                )}
              >
                <div className="relative h-52">
                  <Image
                    src={item.img || "/placeholder.svg"}
                    alt={item.title}
                    fill
                    sizes="(min-width: 768px) 620px, 86vw"
                    className="object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.10),rgba(2,6,23,0.55))]" />
                  <div className="absolute left-6 top-6">
                    <Badge className="bg-white/10 text-white border-white/10 backdrop-blur" variant="outline">
                      #{idx + 1}
                    </Badge>
                  </div>
                </div>
                <div className="p-7 md:p-9">
                  <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-foreground">{item.title}</h2>
                  <p className="mt-3 text-sm md:text-base text-muted-foreground text-pretty">{item.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <Badge key={t} variant="secondary" className="rounded-full">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-col sm:flex-row gap-3">
                    <Button asChild variant="gradient" className="h-11 px-6">
                      <Link href="/produk">
                        Lihat Detail Produk
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="h-11 px-6">
                      <Link href="/cara-beli">Cara Beli</Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToIndex(idx)}
                className={cn("h-2.5 rounded-full transition-all", idx === activeIndex ? "w-8 bg-primary" : "w-2.5 bg-muted hover:bg-muted-foreground/30")}
                aria-label={`Pilih produk unggulan ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

