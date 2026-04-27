"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle2, FileText, Search, ShieldCheck, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

type Step = {
  title: string
  desc: string
  icon: React.ReactNode
  tips: string[]
}

export default function CaraBeliClient() {
  const steps: Step[] = useMemo(
    () => [
      {
        title: "Konsultasi kebutuhan",
        desc: "Kumpulkan konteks bisnis, timeline, dan tujuan proteksi. Kami susun arah program yang paling relevan.",
        icon: <Sparkles className="h-5 w-5 text-primary" />,
        tips: ["Profil risiko", "Jenis aset/proyek", "Target timeline"],
      },
      {
        title: "Risk assessment & data",
        desc: "Siapkan data underwriting: nilai aset, lokasi, aktivitas, loss record, dan kebutuhan klausul.",
        icon: <Search className="h-5 w-5 text-primary" />,
        tips: ["Data aset", "Loss history", "Dokumen kontrak"],
      },
      {
        title: "Desain coverage & wording",
        desc: "Kami rancang opsi coverage dan menyusun slip/wording yang jelas agar minim interpretasi saat klaim.",
        icon: <FileText className="h-5 w-5 text-primary" />,
        tips: ["Coverage tepat", "Exclusion jelas", "Deductible optimal"],
      },
      {
        title: "Placement & negosiasi",
        desc: "Penempatan ke market dengan underwriting story yang rapi dan negosiasi berbasis data.",
        icon: <ShieldCheck className="h-5 w-5 text-primary" />,
        tips: ["Benchmark market", "SLA proses", "Opsi premi"],
      },
      {
        title: "Polis aktif & monitoring",
        desc: "Polis diterbitkan, endorsement dimonitor, dan jalur klaim disiapkan sejak awal.",
        icon: <CheckCircle2 className="h-5 w-5 text-primary" />,
        tips: ["Checklist klaim", "Monitoring renewal", "Update milestone"],
      },
    ],
    [],
  )

  const stepRefs = useRef<Array<HTMLDivElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean) as HTMLDivElement[]
    if (!nodes.length) return

    const io = new IntersectionObserver(
      (entries) => {
        const v = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0]
        if (!v) return
        const idx = nodes.findIndex((n) => n === v.target)
        if (idx >= 0) setActiveIndex(idx)
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.15, 0.35, 0.6] },
    )

    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean) as HTMLDivElement[]
    if (!nodes.length) return

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        const a = first.getBoundingClientRect()
        const b = last.getBoundingClientRect()
        const startY = a.top + a.height * 0.25
        const endY = b.top + b.height * 0.85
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
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Stepper + progress line
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Cara Beli
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Proses dibuat jelas seperti workflow fintech: tiap langkah punya input/output dan milestone yang bisa dipantau.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild variant="gradient" size="lg" className="h-11 px-6">
                  <Link href="/konsultasi">
                    Mulai Konsultasi
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-11 px-6">
                  <Link href="/pembayaran">Lihat Pembayaran</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-[28px] border bg-muted/15 p-7 shadow-sm">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">PROGRESS</div>
              <div className="mt-3 flex items-center gap-4">
                <div className="relative h-28 w-2 rounded-full bg-border/60">
                  <div
                    className="absolute left-0 top-0 w-full rounded-full bg-[linear-gradient(180deg,rgba(59,130,246,0.95),rgba(239,68,68,0.9))]"
                    style={{ height: `${Math.round(progress * 100)}%` }}
                  />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-foreground">Langkah aktif</div>
                  <div className="mt-1 font-display text-xl font-semibold text-foreground">{activeIndex + 1}</div>
                  <div className="mt-2 text-xs text-muted-foreground">{steps[activeIndex]?.title}</div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-5 gap-2">
                {steps.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" })}
                    className={cn(
                      "h-10 rounded-2xl border text-xs font-medium transition-all",
                      idx === activeIndex ? "bg-muted text-foreground border-border" : "bg-background text-muted-foreground hover:bg-muted/40",
                    )}
                    aria-label={`Scroll ke langkah ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="relative">
            <div className="pointer-events-none absolute left-4 top-0 bottom-0 w-px bg-border/70 md:left-7" />
            <div
              className="pointer-events-none absolute left-4 top-0 w-px bg-[linear-gradient(180deg,rgba(59,130,246,0.95),rgba(239,68,68,0.9))] md:left-7"
              style={{ height: `${Math.round(progress * 100)}%` }}
            />

            <div className="space-y-8">
              {steps.map((s, idx) => (
                <div
                  key={s.title}
                  ref={(el) => {
                    stepRefs.current[idx] = el
                  }}
                  className="relative"
                >
                  <div
                    className={cn(
                      "absolute left-4 top-8 h-3.5 w-3.5 -translate-x-1/2 rounded-full border bg-background md:left-7",
                      idx === activeIndex ? "border-primary ring-4 ring-primary/15" : "border-border",
                    )}
                  />
                  <div
                    className={cn(
                      "ml-10 md:ml-14 rounded-[24px] border bg-background/80 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                      idx === activeIndex ? "ring-1 ring-primary/15" : "",
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(239,68,68,0.10))] ring-1 ring-border/60 transition-transform duration-300 hover:scale-[1.05]">
                          {s.icon}
                        </div>
                        <div>
                          <div className="text-xs font-medium tracking-wide text-muted-foreground">LANGKAH {idx + 1}</div>
                          <div className="mt-1 font-display text-2xl font-semibold text-foreground">{s.title}</div>
                        </div>
                      </div>
                      <Badge className="rounded-full" variant={idx <= activeIndex ? "default" : "secondary"}>
                        {idx <= activeIndex ? "aktif" : "selanjutnya"}
                      </Badge>
                    </div>

                    <p className="mt-4 text-sm md:text-base text-muted-foreground text-pretty">{s.desc}</p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      {s.tips.map((t) => (
                        <div key={t} className="rounded-2xl border bg-muted/10 px-4 py-3">
                          <div className="text-xs font-medium tracking-wide text-muted-foreground">TIP</div>
                          <div className="mt-1 text-sm text-foreground/90">{t}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-[26px] border bg-muted/15 p-7">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">CTA</div>
              <div className="mt-2 font-display text-2xl font-semibold text-foreground text-balance">
                Siap mulai dari langkah 1?
              </div>
              <div className="mt-3 text-sm text-muted-foreground">Isi form konsultasi, kami follow up dengan checklist dokumen.</div>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                  <Link href="/konsultasi">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-11 px-6">
                  <Link href="/klaim">Lihat Flow Klaim</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

