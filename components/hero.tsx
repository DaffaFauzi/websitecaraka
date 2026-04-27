"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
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
      id="hero"
      className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="/modern-office-building-background.jpg"
          alt="Gedung perkantoran modern"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.15),transparent_70%)]" />
      </div>

      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl">
            <div
              className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
              Insurance Broker • Risk Management • Insurance Consulting
            </div>

            <h1
              className={`mt-6 text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-sm transition-all duration-1000 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Proteksi Risiko Bisnis yang Terukur, <br className="hidden md:block" /> Penempatan Asuransi yang Tepat
            </h1>

            <p
              className={`mt-6 text-base md:text-lg text-white/90 leading-relaxed max-w-2xl text-pretty drop-shadow-sm transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              PT Caraka Mulia membantu perusahaan merancang program asuransi, melakukan analisis risiko, dan mendampingi
              klaim secara responsif. Fokus pada kejelasan wording, efisiensi biaya, dan kualitas proteksi.
            </p>

            <div
              className={`mt-8 flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Button asChild size="lg" className="shadow-lg h-12 px-8">
                <Link href="/kontak">Konsultasi Gratis</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20 hover:border-white/50 backdrop-blur-sm h-12 px-8">
                <Link href="/layanan">Lihat Layanan</Link>
              </Button>
            </div>

            <div
              className={`mt-12 grid gap-4 sm:grid-cols-3 transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md shadow-lg text-white font-medium">
                Program proteksi sesuai profil risiko
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md shadow-lg text-white font-medium">
                Review wording & klausul untuk tender
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md shadow-lg text-white font-medium">
                Pendampingan klaim cepat dan rapi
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
          onClick={() => scrollToId("#about")}
          className="group flex flex-col items-center text-white/70 hover:text-white transition-colors"
          aria-label="Scroll ke bagian tentang kami"
        >
          <ChevronDown className="h-5 w-5 animate-bounce" />
          <span className="mt-2 text-xs">Scroll</span>
        </button>
      </div>
    </section>
  )
}
