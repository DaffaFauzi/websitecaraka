"use client"

import Link from "next/link"
import { ArrowRight, Quote, Sparkles, Star } from "lucide-react"

import Testimonials from "@/components/sections/testimonials"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function TestimonialClient() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.12 })

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div
            ref={heroRef}
            className={`relative overflow-hidden rounded-[36px] border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.86),rgba(30,58,138,0.78),rgba(88,28,135,0.55))] p-8 md:p-10 text-white shadow-2xl transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.34),transparent_60%)] blur-3xl" />
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.22),transparent_60%)] blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.10),transparent_60%)] opacity-50" />

            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-white/90 transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[-6deg]" />
                  Social proof
                </div>
                <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">
                  Testimoni Klien
                </h1>
                <p className="mt-4 max-w-2xl text-sm md:text-base text-white/75 text-pretty">
                  Cerita nyata tentang proses yang rapi: dari struktur program, negosiasi market, sampai dukungan klaim.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/12 bg-white/10 p-6 backdrop-blur-xl">
                <div className="text-xs font-medium tracking-wide text-white/70">RINGKASAN</div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="font-display text-4xl font-semibold tracking-tight">5.0</div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-white text-white" />
                    ))}
                  </div>
                </div>
                <div className="mt-2 text-sm text-white/75">
                  Rating dari testimoni terpilih (placeholder, bisa diganti dari data internal).
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button asChild variant="gradient" className="h-11 px-6 w-full sm:w-auto">
                    <Link href="/layanan/konsultasi">
                      Konsultasi Gratis
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-11 px-6 w-full sm:w-auto bg-white/10 text-white border-white/18 hover:bg-white/15 hover:border-white/25"
                  >
                    <Link href="/kontak">Kontak Resmi</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-background">
        <div className="container-premium">
          <div ref={gridRef} className="grid gap-6 md:grid-cols-3">
            {[
              { k: "Wording", v: "Klausula kritikal disepakati sebelum binding." },
              { k: "Placement", v: "Market response dibandingkan dengan transparan." },
              { k: "Claims", v: "Checklist dan milestone dibuat sejak awal." },
            ].map((m, index) => (
              <Card
                key={m.k}
                className={`rounded-[28px] border bg-background/70 backdrop-blur-sm interactive-card hover-glow ${
                  gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: gridVisible ? `${index * 90}ms` : "0ms" }}
              >
                <CardContent className="p-7">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.16),rgba(239,68,68,0.10))] ring-1 ring-border/60 transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[-6deg] group-hover:scale-[1.05]">
                      <Quote className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs font-medium tracking-wide text-muted-foreground">{m.k.toUpperCase()}</div>
                      <div className="mt-2 text-sm font-semibold text-foreground">{m.v}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  )
}

