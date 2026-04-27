"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

type Milestone = {
  year: string
  title: string
  description: string
  highlight?: boolean
}

export default function SejarahClient() {
  const milestones: Milestone[] = useMemo(
    () => [
      {
        year: "2006",
        title: "Fondasi layanan broker",
        description: "Mulai melayani kebutuhan penempatan asuransi korporasi dengan proses dokumentasi yang rapi.",
      },
      {
        year: "2010",
        title: "Scale-up penanganan klaim",
        description: "Membangun playbook klaim dan sistem checklist dokumen untuk mempercepat proses settlement.",
        highlight: true,
      },
      {
        year: "2015",
        title: "Risk survey & advisory",
        description: "Menguatkan kapabilitas risk assessment untuk program properti, engineering, dan marine cargo.",
      },
      {
        year: "2020",
        title: "Operating model yang terukur",
        description: "Memperkenalkan SLA internal dan status update progres berbasis milestone untuk klien.",
        highlight: true,
      },
      {
        year: "2024",
        title: "Modernisasi pengalaman nasabah",
        description: "Standarisasi komunikasi, template dokumen, dan monitoring untuk meningkatkan kualitas layanan.",
      },
    ],
    [],
  )

  const itemRefs = useRef<Array<HTMLDivElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean) as HTMLDivElement[]
    if (!nodes.length) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0]
        if (!visible) return
        const nextIndex = nodes.findIndex((n) => n === visible.target)
        if (nextIndex >= 0) setActiveIndex(nextIndex)
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.15, 0.35, 0.55] },
    )

    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean) as HTMLDivElement[]
    if (!nodes.length) return

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = window.requestAnimationFrame(() => {
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        const rectA = first.getBoundingClientRect()
        const rectB = last.getBoundingClientRect()
        const startY = rectA.top + rectA.height * 0.2
        const endY = rectB.top + rectB.height * 0.8
        const t = (window.innerHeight * 0.5 - startY) / Math.max(1, endY - startY)
        setProgress(Math.min(1, Math.max(0, t)))
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(59,130,246,0.12),transparent_55%),radial-gradient(circle_at_70%_10%,rgba(239,68,68,0.10),transparent_60%)]" />
        <div className="container-premium pt-16 md:pt-20 pb-14">
          <div className="flex items-start justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Timeline perusahaan
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Sejarah & Milestone
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Perjalanan kami dibentuk oleh disiplin proses: dokumentasi yang rapi, komunikasi yang jelas, dan dukungan
                klaim yang responsif.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild variant="gradient" size="lg" className="h-11 px-6">
                  <Link href="/konsultasi">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-11 px-6">
                  <Link href="/legalitas">Lihat Legalitas</Link>
                </Button>
              </div>
            </div>

            <div className="hidden lg:block w-[320px]">
              <div className="rounded-3xl border bg-muted/15 p-5 shadow-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">PROGRESS</div>
                <div className="mt-3 flex items-center gap-4">
                  <div className="relative h-28 w-2 rounded-full bg-border/60">
                    <div
                      className="absolute left-0 top-0 w-full rounded-full bg-[linear-gradient(180deg,rgba(59,130,246,0.95),rgba(239,68,68,0.9))]"
                      style={{ height: `${Math.round(progress * 100)}%` }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-foreground">Tahun aktif</div>
                    <div className="mt-1 font-display text-3xl font-semibold text-foreground">{milestones[activeIndex]?.year}</div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      Scroll untuk melihat milestone. Tahun penting ditandai dengan badge.
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-5 gap-2">
                  {milestones.map((m, idx) => (
                    <button
                      key={m.year}
                      className={cn(
                        "h-10 rounded-2xl border text-xs font-medium transition-all",
                        idx === activeIndex ? "bg-muted text-foreground border-border" : "bg-background text-muted-foreground hover:bg-muted/40",
                      )}
                      onClick={() => itemRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" })}
                      aria-label={`Scroll ke ${m.year}`}
                      type="button"
                    >
                      {m.year}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y-tight">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-3">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">NAVIGASI</div>
                {milestones.map((m, idx) => (
                  <button
                    key={m.year}
                    type="button"
                    onClick={() => itemRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" })}
                    className={cn(
                      "w-full text-left rounded-2xl border px-4 py-3 transition-all",
                      idx === activeIndex
                        ? "bg-[linear-gradient(135deg,rgba(59,130,246,0.10),rgba(239,68,68,0.08))] border-border shadow-sm"
                        : "bg-background hover:bg-muted/30",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-display text-lg font-semibold text-foreground">{m.year}</div>
                      {m.highlight ? (
                        <Badge className="bg-primary/10 text-primary" variant="secondary">
                          penting
                        </Badge>
                      ) : null}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">{m.title}</div>
                  </button>
                ))}
              </div>
            </aside>

            <div className="relative">
              <div className="pointer-events-none absolute left-4 top-0 bottom-0 w-px bg-border/70 lg:left-7" />
              <div className="space-y-8">
                {milestones.map((m, idx) => (
                  <div
                    key={m.year}
                    ref={(el) => {
                      itemRefs.current[idx] = el
                    }}
                    className="relative"
                  >
                    <div
                      className={cn(
                        "absolute left-4 top-7 h-3.5 w-3.5 -translate-x-1/2 rounded-full border bg-background lg:left-7",
                        idx === activeIndex ? "border-primary ring-4 ring-primary/15" : "border-border",
                      )}
                    />
                    <div
                      className={cn(
                        "ml-10 lg:ml-14 rounded-[22px] border bg-background/80 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                        m.highlight ? "ring-1 ring-primary/20" : "",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="font-display text-2xl font-semibold text-foreground">{m.year}</div>
                          <div className="mt-1 text-sm font-medium text-foreground/80">{m.title}</div>
                        </div>
                        {m.highlight ? (
                          <Badge className="bg-[linear-gradient(135deg,rgba(59,130,246,0.18),rgba(239,68,68,0.14))] text-foreground border-border">
                            Milestone penting
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Perjalanan</Badge>
                        )}
                      </div>
                      <p className="mt-4 text-sm md:text-base text-muted-foreground text-pretty">{m.description}</p>
                      <div className="mt-6 flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="rounded-full">
                          Proses
                        </Badge>
                        <Badge variant="outline" className="rounded-full">
                          Dokumentasi
                        </Badge>
                        <Badge variant="outline" className="rounded-full">
                          SLA layanan
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 rounded-[26px] border bg-muted/15 p-7">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">NEXT</div>
                <div className="mt-2 font-display text-2xl font-semibold text-foreground text-balance">
                  Ingin program proteksi yang rapi dan terukur?
                </div>
                <div className="mt-3 text-sm text-muted-foreground">
                  Mulai dari konsultasi: kami bantu menyusun opsi coverage, timeline proses, dan checklist dokumen.
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                    <Link href="/konsultasi">
                      Konsultasi Gratis
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="h-11 px-6">
                    <Link href="/cara-beli">Lihat Cara Beli</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

