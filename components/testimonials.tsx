"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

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

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Testimoni Klien
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Mendengar langsung dari klien kami tentang pengalaman pendampingan penutupan asuransi dan klaim.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="overflow-hidden border-border/70 shadow-sm">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <div className="mb-6">
                  <div className="relative mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full ring-1 ring-border">
                    <Image
                      src={testimonials[currentIndex].image || "/placeholder.svg"}
                      alt={testimonials[currentIndex].name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-lg md:text-xl text-foreground mb-6 italic text-pretty">
                  &ldquo;{testimonials[currentIndex].text}&rdquo;
                </blockquote>

                <div>
                  <p className="font-semibold text-foreground">{testimonials[currentIndex].name}</p>
                  <p className="text-primary">{testimonials[currentIndex].position}</p>
                  <p className="text-muted-foreground text-sm">{testimonials[currentIndex].company}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full bg-background/70 backdrop-blur border-border/70 hover:bg-background"
            onClick={prevTestimonial}
            aria-label="Testimoni sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full bg-background/70 backdrop-blur border-border/70 hover:bg-background"
            onClick={nextTestimonial}
            aria-label="Testimoni berikutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted"
                }`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Buka testimoni ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
