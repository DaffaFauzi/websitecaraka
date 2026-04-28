"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowUpRight, BarChart3, ChevronDown, ShieldCheck, Sparkles } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [parallaxY, setParallaxY] = useState(0)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = window.requestAnimationFrame(() => {
        const y = Math.max(0, Math.min(window.scrollY * 0.08, 48))
        setParallaxY(y)
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  const scrollToId = (elementId: string) => {
    const element = document.getElementById(elementId.replace("#", ""))
    if (element) {
      const headerHeight = 80
      const elementPosition = element.offsetTop - headerHeight
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <section
      id="beranda"
      className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden scroll-mt-28"
    >
      <div className="absolute inset-0">
        <Image
          src="/visual/hero-risk.svg"
          alt="Ilustrasi proteksi risiko bisnis"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.84),rgba(2,6,23,0.3),rgba(2,6,23,0.88))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(59,130,246,0.18),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_40%,rgba(239,68,68,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.12),transparent_55%)]" />
      </div>

      <div className="relative z-10 w-full">
        <div className="container-premium py-20 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="max-w-xl">
              <div
                className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-accent/20 text-brand-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                Broker Asuransi • Risk Advisory • Klaim Assistance
              </div>

              <h1
                className={`mt-6 font-display text-4xl md:text-6xl font-semibold tracking-tight text-white text-balance drop-shadow-sm transition-all duration-1000 delay-100 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                Proteksi Risiko Bisnis yang Lebih Cerdas
              </h1>

              <p
                className={`mt-6 text-base md:text-lg text-white/90 leading-relaxed max-w-2xl text-pretty drop-shadow-sm transition-all duration-1000 delay-200 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                Pemetaan risiko, penempatan polis, dan pendampingan klaim dengan alur kerja yang rapi untuk finance, legal, dan operasional.
              </p>

              <div
                className={`mt-8 flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <Button asChild size="lg" variant="gradient" className="h-12 px-8">
                  <Link href="/#kontak">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white/25 hover:bg-white/15 hover:border-white/40 backdrop-blur-sm h-12 px-8"
                >
                  <Link href="/#layanan">Lihat Layanan</Link>
                </Button>
              </div>

              <div
                className={`mt-10 grid gap-3 sm:grid-cols-3 transition-all duration-1000 delay-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <div className="rounded-2xl border border-white/18 bg-white/10 px-5 py-4 backdrop-blur-md shadow-lg text-white">
                  <div className="text-sm font-semibold">Wording jelas</div>
                  <div className="mt-1 text-xs text-white/75">Untuk tender & underwriting</div>
                </div>
                <div className="rounded-2xl border border-white/18 bg-white/10 px-5 py-4 backdrop-blur-md shadow-lg text-white">
                  <div className="text-sm font-semibold">Penempatan rapi</div>
                  <div className="mt-1 text-xs text-white/75">Efisien biaya, tepat coverage</div>
                </div>
                <div className="rounded-2xl border border-white/18 bg-white/10 px-5 py-4 backdrop-blur-md shadow-lg text-white">
                  <div className="text-sm font-semibold">Klaim terukur</div>
                  <div className="mt-1 text-xs text-white/75">Update progres transparan</div>
                </div>
              </div>
            </div>

            <div
              className={`relative transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div
                className="group relative overflow-hidden rounded-[28px] border border-white/14 bg-white/10 shadow-2xl backdrop-blur"
                style={{ transform: `translateY(${parallaxY}px)` }}
              >
                <div className="media-frame aspect-[4/3] rounded-none border-0">
                  <Image
                    src="/visual/konsultasi.svg"
                    alt="Ilustrasi konsultasi risiko dan program asuransi"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover media-zoom"
                  />
                  <div className="media-dim" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(59,130,246,0.26),transparent_60%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_65%,rgba(99,102,241,0.18),transparent_60%)]" />
                </div>

                <div className="absolute left-5 top-5 rounded-2xl border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-lg animate-float-y">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div className="text-white">
                      <div className="text-sm font-semibold">Trust-first</div>
                      <div className="text-xs text-white/70">Proses transparan & patuh</div>
                    </div>
                  </div>
                </div>

                <div className="absolute right-5 bottom-5 rounded-2xl border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-lg animate-float-xy">
                  <div className="flex items-center gap-3 text-white">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-accent/20 text-brand-accent">
                      <BarChart3 className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold">Monitoring polis</div>
                      <div className="text-xs text-white/70">Reminder renewal & endorsement</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -left-6 top-[46%] w-fit rounded-2xl border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-lg animate-float-xy">
                  <div className="text-white">
                    <div className="text-xs text-white/70">SLA layanan</div>
                    <div className="font-display text-xl font-semibold tracking-tight">Respons cepat</div>
                  </div>
                </div>
                <div className="absolute -right-6 top-[28%] w-fit rounded-2xl border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-lg animate-float-y">
                  <div className="text-white">
                    <div className="text-xs text-white/70">Dokumen</div>
                    <div className="font-display text-xl font-semibold tracking-tight">Checklist rapi</div>
                  </div>
                </div>

                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35),transparent_65%)] blur-2xl" />
                <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.26),transparent_65%)] blur-2xl" />
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/70">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/10 px-3 py-1 backdrop-blur">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  Konsultasi cepat via WhatsApp
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <button
          onClick={() => scrollToId("#produk")}
          className="group flex flex-col items-center text-white/70 hover:text-white transition-colors"
          aria-label="Scroll ke bagian produk"
        >
          <ChevronDown className="h-5 w-5 animate-bounce" />
          <span className="mt-2 text-xs">Scroll</span>
        </button>
      </div>
    </section>
  )
}
