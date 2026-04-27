"use client"

import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react"
import { useEffect, useMemo, useState } from "react"

function useCountUp(enabled: boolean, end: number, durationMs = 900) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!enabled) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(end * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [enabled, end, durationMs])

  return value
}

export default function About() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.15 })

  const years = useCountUp(gridVisible, 10)
  const clients = useCountUp(gridVisible, 50)

  const highlights = useMemo(
    () => [
      { label: "Profesional", icon: <ShieldCheck className="h-4 w-4" /> },
      { label: "Independen", icon: <CheckCircle2 className="h-4 w-4" /> },
      { label: "Berpengalaman", icon: <Sparkles className="h-4 w-4" /> },
    ],
    [],
  )

  return (
    <section id="tentang-kami" className="bg-background section-y scroll-mt-28">
      <div className="container-premium">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Tentang Caraka
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Caraka adalah broker asuransi yang membantu bisnis menyusun strategi proteksi, menempatkan polis secara tepat,
            dan mengelola klaim dengan proses yang rapi serta terukur.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`grid gap-10 lg:grid-cols-[0.95fr_1.05fr] items-center transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="group relative">
            <div className="relative overflow-hidden rounded-[28px] border bg-muted/10 elev-1">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/modern-office-building-background.jpg"
                  alt="Tim dan lingkungan kerja Caraka"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.22),transparent_60%)]" />
              </div>
            </div>

            <div className="absolute -right-3 bottom-6 w-[82%] sm:w-[70%] rounded-2xl border border-white/12 bg-white/10 p-4 backdrop-blur-xl shadow-lg">
              <div className="flex items-center gap-3 text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-semibold">Pendampingan end-to-end</div>
                  <div className="mt-0.5 text-xs text-white/75">Dari risk mapping, penempatan polis, hingga klaim.</div>
                </div>
              </div>
            </div>

            <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/10 px-3 py-2 text-xs font-medium text-white backdrop-blur-xl shadow-lg">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
              Since 2010
            </div>
            <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_65%)] blur-2xl" />
          </div>

          <div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-foreground text-balance">
              Broker asuransi modern dengan eksekusi yang rapi
            </h3>
            <p className="mt-4 text-muted-foreground text-pretty">
              Kami fokus pada clarity, kontrol proses, dan komunikasi yang mudah dipahami—agar keputusan proteksi lebih
              cepat, tepat, dan bisa dipertanggungjawabkan.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.label} className="flex items-center gap-2 rounded-2xl border bg-background/80 px-4 py-3 interactive-card hover-glow">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {item.icon}
                  </span>
                  <div className="text-sm font-medium text-foreground">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <div className="h-px w-full bg-[linear-gradient(90deg,transparent,rgba(59,130,246,0.35),rgba(239,68,68,0.28),transparent)]" />
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="flex items-center justify-between rounded-2xl border bg-muted/10 px-5 py-4 elev-1">
                  <div>
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">PENGALAMAN</div>
                    <div className="mt-1 font-display text-2xl font-semibold tracking-tight text-foreground">{years}+</div>
                  </div>
                  <div className="text-sm text-muted-foreground">Tahun</div>
                </div>
                <div className="flex items-center justify-between rounded-2xl border bg-muted/10 px-5 py-4 elev-1">
                  <div>
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">KLIEN</div>
                    <div className="mt-1 font-display text-2xl font-semibold tracking-tight text-foreground">{clients}+</div>
                  </div>
                  <div className="text-sm text-muted-foreground">Aktif</div>
                </div>
                <div className="flex items-center justify-between rounded-2xl border bg-muted/10 px-5 py-4 elev-1">
                  <div>
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">SUPPORT</div>
                    <div className="mt-1 font-display text-2xl font-semibold tracking-tight text-foreground">24/7</div>
                  </div>
                  <div className="text-sm text-muted-foreground">WA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
