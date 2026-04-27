"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [api, setApi] = useState<CarouselApi | null>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const testimonials = [
    {
      name: "H. Pratama",
      position: "Head of Procurement",
      image: "/placeholder-user.jpg",
      rating: 5,
      text: "Tim PT Caraka Mulia membantu kami menyusun program asuransi konstruksi yang sesuai kontrak dan memastikan wording jelas. Responsnya cepat dan komunikasinya rapi.",
      company: "Perusahaan Konstruksi",
    },
    {
      name: "A. Nugroho",
      position: "Plant Manager",
      image: "/placeholder-user.jpg",
      rating: 5,
      text: "Risk survey dan rekomendasi perbaikan yang diberikan sangat membantu. Penutupan properti menjadi lebih tepat dan proses underwriting lebih lancar.",
      company: "Manufaktur",
    },
    {
      name: "S. Kurnia",
      position: "Finance Director",
      image: "/placeholder-user.jpg",
      rating: 5,
      text: "Pendampingan klaimnya detail dan terstruktur. Dokumen disiapkan sejak awal sehingga settlement berjalan lebih cepat dari estimasi awal.",
      company: "Perdagangan & Distribusi",
    },
    {
      name: "R. Amelia",
      position: "Logistics Lead",
      image: "/placeholder-user.jpg",
      rating: 5,
      text: "Untuk pengiriman barang, tim membantu memilih skema marine cargo yang sesuai dan menjelaskan klausul penting dengan bahasa yang mudah dipahami.",
      company: "Logistics & Supply Chain",
    },
    {
      name: "D. Santoso",
      position: "General Affair Manager",
      image: "/placeholder-user.jpg",
      rating: 5,
      text: "Program asuransi kendaraan operasional kami jadi lebih rapi. Proses endorsement cepat dan selalu ada update status saat terjadi klaim.",
      company: "Perusahaan Jasa",
    },
  ]

  useEffect(() => {
    if (!api) return
    const onSelect = () => {
      setCurrentIndex(api.selectedScrollSnap())
      setCanScrollPrev(api.canScrollPrev())
      setCanScrollNext(api.canScrollNext())
    }
    onSelect()
    api.on("select", onSelect)
    api.on("reInit", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  useEffect(() => {
    if (!api) return
    const id = window.setInterval(() => {
      api.scrollNext()
    }, 6500)
    return () => window.clearInterval(id)
  }, [api])

  return (
    <section id="testimoni" className="bg-background section-y scroll-mt-28">
      <div className="container-premium">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Testimoni Klien
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Mendengar langsung dari klien kami tentang pengalaman pendampingan penutupan asuransi dan klaim.
          </p>
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12),transparent_62%)] blur-3xl" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.10),transparent_62%)] blur-3xl" />

          <Carousel setApi={(nextApi) => setApi(nextApi)} opts={{ align: "center", loop: true }} className="relative">
            <CarouselContent className="-ml-4">
              {testimonials.map((t) => (
                <CarouselItem key={t.name} className="pl-4 md:basis-4/5">
                  <Card className="group relative overflow-hidden border-border/70 bg-background/70 backdrop-blur-sm interactive-card hover-glow">
                    <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14),transparent_60%)] blur-3xl" />
                    <div className="pointer-events-none absolute -left-24 -bottom-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.10),transparent_60%)] blur-3xl" />

                    <CardContent className="p-8 md:p-12">
                      <div className="flex flex-col gap-7 md:flex-row md:items-start">
                        <div className="flex items-center gap-4 md:w-56 md:flex-col md:items-start">
                          <div className="relative h-16 w-16 overflow-hidden rounded-full ring-1 ring-border bg-muted md:h-20 md:w-20">
                            <Image
                              src={t.image || "/placeholder.svg"}
                              alt={t.name}
                              fill
                              sizes="80px"
                              className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                            />
                          </div>
                          <div>
                            <div className="font-semibold text-foreground">{t.name}</div>
                            <div className="text-sm text-primary">{t.position}</div>
                            <div className="text-xs text-muted-foreground">{t.company}</div>
                            <div className="mt-3 flex items-center gap-1">
                              {Array.from({ length: t.rating }).map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                              ))}
                              <span className="ml-2 text-xs font-medium text-muted-foreground">{t.rating}.0</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex-1">
                          <div className="flex items-start gap-3">
                            <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(239,68,68,0.10))] ring-1 ring-border/60">
                              <Quote className="h-5 w-5 text-primary" />
                            </div>
                            <blockquote className="text-base md:text-lg leading-relaxed text-foreground/90 text-pretty">
                              {t.text}
                            </blockquote>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <Button
            variant="outline"
            size="icon"
            disabled={!canScrollPrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/75 backdrop-blur border-border/70 hover:bg-background"
            onClick={() => api?.scrollPrev()}
            aria-label="Testimoni sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            disabled={!canScrollNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/75 backdrop-blur border-border/70 hover:bg-background"
            onClick={() => api?.scrollNext()}
            aria-label="Testimoni berikutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  index === currentIndex ? "bg-primary w-8" : "bg-muted hover:bg-muted-foreground/30"
                }`}
                onClick={() => api?.scrollTo(index)}
                aria-label={`Buka testimoni ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
