"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

function useTypeReveal(text: string, speedMs = 18) {
  const [value, setValue] = useState("")

  useEffect(() => {
    let i = 0
    let raf = 0
    let last = performance.now()

    const tick = (now: number) => {
      const dt = now - last
      if (dt >= speedMs) {
        last = now
        i = Math.min(text.length, i + Math.max(1, Math.floor(dt / speedMs)))
        setValue(text.slice(0, i))
      }
      if (i < text.length) raf = requestAnimationFrame(tick)
    }

    setValue("")
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, speedMs])

  return value
}

export default function VisiMisiClient() {
  const phrases = useMemo(
    () => [
      "Proteksi yang bisa dipertanggungjawabkan.",
      "Proses yang transparan dan terukur.",
      "Dukungan klaim yang disiplin.",
    ],
    [],
  )

  const [phraseIndex, setPhraseIndex] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => {
      setPhraseIndex((p) => (p + 1) % phrases.length)
    }, 5200)
    return () => window.clearInterval(id)
  }, [phrases.length])

  const typed = useTypeReveal(phrases[phraseIndex], 22)

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.92),rgba(2,6,23,0.78),rgba(2,6,23,0.24),transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(59,130,246,0.20),transparent_55%),radial-gradient(circle_at_70%_20%,rgba(239,68,68,0.14),transparent_60%)]" />
        <div className="container-premium pt-20 pb-14 md:pt-24 md:pb-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-white" />
                Filosofi layanan
              </div>
              <h1 className="mt-5 font-display text-4xl md:text-6xl font-semibold tracking-tight text-white text-balance">
                Visi & Misi
                <span className="block mt-3 text-white/70 font-display text-2xl md:text-3xl">
                  <span className="sr-only">{phrases[phraseIndex]}</span>
                  <span aria-hidden="true" className="inline-flex items-center">
                    <span className="text-white">{typed}</span>
                    <span className="ml-1 inline-block h-6 w-px bg-white/60 animate-pulse" />
                  </span>
                </span>
              </h1>
              <p className="mt-6 text-base md:text-lg text-white/70 text-pretty">
                Kami menyatukan disiplin corporate governance dengan kecepatan eksekusi fintech: ringkas, jelas, dan fokus
                pada outcome.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                  <Link href="/konsultasi">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-11 px-6 bg-white/10 text-white border-white/20 hover:bg-white/15 hover:border-white/30"
                >
                  <Link href="/sejarah">Lihat Sejarah</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl">
              <div className="text-xs font-medium tracking-wide text-white/70">NAVIGASI CEPAT</div>
              <div className="mt-3 grid gap-2">
                {[
                  { label: "Legalitas", href: "/legalitas" },
                  { label: "Pengurus", href: "/pengurus" },
                  { label: "Mitra", href: "/mitra" },
                  { label: "Klaim", href: "/klaim" },
                ].map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 transition-all hover:bg-white/10 hover:text-white hover:-translate-y-0.5",
                    )}
                    style={{ transitionDelay: `${idx * 40}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{item.label}</div>
                      <ArrowRight className="h-4 w-4 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(59,130,246,0.18),rgba(239,68,68,0.14))] p-4">
                <div className="text-xs font-medium tracking-wide text-white/80">PRINSIP</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge className="bg-white/10 text-white border-white/10" variant="outline">
                    Transparan
                  </Badge>
                  <Badge className="bg-white/10 text-white border-white/10" variant="outline">
                    Terukur
                  </Badge>
                  <Badge className="bg-white/10 text-white border-white/10" variant="outline">
                    Responsible
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <div className="sticky top-28 rounded-[26px] border bg-muted/15 p-6 shadow-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">GARIS BESAR</div>
                <div className="mt-3 font-display text-2xl font-semibold text-foreground text-balance">
                  Cara kami bekerja: ringkas, rapi, accountable.
                </div>
                <div className="mt-4 text-sm text-muted-foreground">
                  Visi dan misi diterjemahkan menjadi pola kerja yang bisa diukur: checklist, milestone, dan SLA.
                </div>
                <div className="mt-6">
                  <Button asChild size="sm" variant="outline" className="h-9">
                    <Link href="/layanan">
                      Lihat Layanan
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 grid gap-6">
              <div className="rounded-[28px] border bg-background/80 p-8 shadow-sm backdrop-blur-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">VISI</div>
                <div className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
                  Menjadi mitra pialang asuransi yang membantu bisnis mengambil keputusan proteksi yang tepat dan cepat.
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {[
                    "Keputusan berbasis data dan risk story yang jelas",
                    "Coverage yang tepat, bukan sekadar luas",
                    "Proses yang bisa diaudit dan dipantau",
                    "Eksekusi cepat dengan komunikasi rapi",
                  ].map((t) => (
                    <div key={t} className="rounded-2xl border bg-muted/10 px-4 py-3">
                      <div className="text-sm text-foreground/90">{t}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(239,68,68,0.06))] p-8 shadow-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">MISI</div>
                <div className="mt-2 grid gap-4 md:grid-cols-2">
                  {[
                    {
                      title: "Menyusun program proteksi yang tepat",
                      body: "Analisis kebutuhan, mapping risiko, dan desain coverage sesuai kontrak & operasi.",
                    },
                    {
                      title: "Meningkatkan kualitas klaim",
                      body: "Checklist dokumen, timeline, dan pendampingan yang disiplin agar settlement lebih cepat.",
                    },
                    {
                      title: "Membangun transparansi proses",
                      body: "Milestone, update status, dan SLA yang jelas untuk semua aktivitas layanan.",
                    },
                    {
                      title: "Kolaborasi kuat dengan partner",
                      body: "Menghubungkan kebutuhan klien dengan market melalui negosiasi yang fair dan terukur.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="group rounded-[22px] border bg-background/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                      <div className="font-semibold text-foreground">{item.title}</div>
                      <div className="mt-2 text-sm text-muted-foreground text-pretty">{item.body}</div>
                      <div className="mt-5 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(2,6,23,0.12),transparent)]" />
                      <div className="mt-4 text-xs text-muted-foreground">Standar 8pt spacing • Radius premium • Shadow layered</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

