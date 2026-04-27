"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Eye, Heart, Target } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function About() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation({ threshold: 0.15 })
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.2 })

  const values = [
    {
      icon: <Eye className="w-8 h-8 text-primary" />,
      title: "Visi",
      description:
        "Menjadi pialang asuransi dan mitra manajemen risiko yang terpercaya untuk bisnis di Indonesia.",
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Misi",
      description:
        "Memberikan advisory yang jelas, penempatan asuransi yang tepat, serta pendampingan klaim yang responsif.",
    },
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: "Nilai",
      description:
        "Integritas, profesionalisme, dan kepatuhan menjadi fondasi layanan kami untuk melindungi kepentingan klien.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Tentang PT Caraka Mulia
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Kami adalah mitra pialang asuransi dan konsultan manajemen risiko untuk membantu perusahaan menyusun program
            proteksi yang relevan, transparan, dan selaras dengan kebutuhan operasional.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center transition-all duration-1000 ${
            gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground text-balance">
              Pendekatan Profesional untuk Risk Advisory dan Penempatan Asuransi
            </h3>
            <p className="mt-4 text-muted-foreground text-pretty">
              Kami membantu mengidentifikasi eksposur risiko, menyusun strategi proteksi, dan memastikan wording polis
              jelas agar proses underwriting dan klaim berjalan efektif.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Broker profesional dan independen",
                "Tim berpengalaman lintas industri",
                "Proses klaim yang terukur dan rapi",
                "Fokus pada kualitas proteksi",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-lg border bg-background p-4">
                  <CheckCircle className="mt-0.5 h-5 w-5 text-primary" />
                  <div className="text-sm text-foreground/90">{item}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-xl border bg-muted/30 p-4">
                <div className="text-2xl font-semibold tracking-tight text-foreground">10+</div>
                <div className="mt-1 text-xs text-muted-foreground">Pengalaman industri</div>
              </div>
              <div className="rounded-xl border bg-muted/30 p-4">
                <div className="text-2xl font-semibold tracking-tight text-foreground">50+</div>
                <div className="mt-1 text-xs text-muted-foreground">Program proteksi</div>
              </div>
              <div className="rounded-xl border bg-muted/30 p-4">
                <div className="text-2xl font-semibold tracking-tight text-foreground">24/7</div>
                <div className="mt-1 text-xs text-muted-foreground">Dukungan klaim</div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border bg-muted/30">
            <div className="relative aspect-[4/5]">
              <Image
                src="/modern-office-building-background.jpg"
                alt="Konsultasi manajemen risiko"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
            </div>
            <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <div className="text-sm font-medium text-white">Why Choose Us</div>
              <div className="mt-1 text-xs text-white/80">
                Pendekatan berbasis data, komunikasi jelas, dan eksekusi disiplin.
              </div>
            </div>
          </div>
        </div>

        <div ref={cardsRef} className="mt-14 grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card
              key={index}
              className={`hover:shadow-lg transition-all duration-500 ${
                cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: cardsVisible ? `${index * 120}ms` : "0ms",
              }}
            >
              <CardContent className="p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                </div>
                <p className="mt-4 text-muted-foreground text-pretty">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
