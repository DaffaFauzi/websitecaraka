"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Building2, Clock, Mail, MapPin, MessageCircle, Phone, Send, User, ArrowRight, CheckCircle } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const { ref: contactRef, isVisible: contactVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.15 })

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Nama wajib diisi"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email wajib diisi"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Format email tidak valid"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Nomor telepon wajib diisi"
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subjek wajib diisi"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Pesan wajib diisi"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Pesan minimal 10 karakter"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      })
    }, 3000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  if (isSubmitted) {
    return (
      <section id="kontak" className="bg-muted/10 section-y scroll-mt-28">
        <div className="container-premium">
          <div className="max-w-2xl mx-auto text-center">
            <Card>
              <CardContent className="p-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-foreground mb-4">Pesan Terkirim!</h3>
                <p className="text-muted-foreground">
                  Terima kasih atas pesan Anda. Tim kami akan menghubungi Anda dalam 1x24 jam.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="kontak" className="bg-muted/10 section-y scroll-mt-28">
      <div ref={contactRef} className="container-premium">
        <div
          className={`relative overflow-hidden rounded-[28px] border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.88),rgba(30,58,138,0.76),rgba(88,28,135,0.50))] px-6 py-12 text-white shadow-2xl transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            contactVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35),transparent_60%)] blur-2xl" />
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.28),transparent_60%)] blur-2xl" />
          <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_110%,rgba(255,255,255,0.10),transparent_60%)]" />

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                Siap Melindungi Bisnis Anda?
              </h2>
              <p className="mt-3 text-sm md:text-base text-white/75 max-w-2xl text-pretty">
                Ceritakan kebutuhan proteksi dan timeline Anda. Kami akan bantu menyusun opsi coverage, strategi
                penempatan, dan langkah klaim yang rapi.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                <Link href="/#kontak">
                  Konsultasi Sekarang
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 px-6 bg-white/10 text-white border-white/20 hover:bg-white/15 hover:border-white/30"
              >
                <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
                  WhatsApp
                  <MessageCircle className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <div
            className={`space-y-8 transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-100 ${
              contactVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">Kontak</h3>
              <p className="mt-2 text-sm text-muted-foreground">Pilih kanal komunikasi yang paling nyaman untuk tim Anda.</p>
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border bg-background/80 p-5 shadow-sm">
                  <MapPin className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-foreground">Alamat Kantor</div>
                    <div className="mt-1 text-sm text-muted-foreground">Jl. Jend. Sudirman, Jakarta, Indonesia</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border bg-background/80 p-5 shadow-sm">
                  <Phone className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-foreground">Telepon & WhatsApp</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      <a className="hover:text-primary transition-colors" href="tel:+622112345678">
                        +62 21 1234 5678
                      </a>
                      <div>
                        <a className="hover:text-primary transition-colors" href="https://wa.me/6281234567890">
                          +62 812 3456 7890 (WhatsApp)
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border bg-background/80 p-5 shadow-sm">
                  <Mail className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-foreground">Email</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      <a className="hover:text-primary transition-colors" href="mailto:info@ptcarakamulia.co.id">
                        info@ptcarakamulia.co.id
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border bg-background/80 p-5 shadow-sm">
                  <Clock className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-foreground">Jam Operasional</div>
                    <div className="mt-1 text-sm text-muted-foreground">Senin - Jumat: 09:00 - 18:00 WIB</div>
                  </div>
                </div>
              </div>
            </div>

            <Card className="overflow-hidden shadow-sm">
              <CardContent className="p-0">
                <div className="relative h-72">
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(2,6,23,0.18))]" />
                  <iframe
                    src="https://www.google.com/maps?q=Jl.%20Jend.%20Sudirman%2C%20Jakarta%2C%20Indonesia&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card
            className={`transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-200 ${contactVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <CardHeader className="border-b">
              <CardTitle className="font-display">Kirim Pesan</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap *</Label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Masukkan nama lengkap"
                        className={`h-11 rounded-xl pl-10 focus-visible:ring-primary/35 ${errors.name ? "border-red-500" : ""}`}
                      />
                    </div>
                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="nama@email.com"
                        className={`h-11 rounded-xl pl-10 focus-visible:ring-primary/35 ${errors.email ? "border-red-500" : ""}`}
                      />
                    </div>
                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Nomor Telepon *</Label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+62 812 3456 7890"
                        className={`h-11 rounded-xl pl-10 focus-visible:ring-primary/35 ${errors.phone ? "border-red-500" : ""}`}
                      />
                    </div>
                    {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Nama Perusahaan</Label>
                    <div className="relative">
                      <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="PT. Nama Perusahaan"
                        className="h-11 rounded-xl pl-10 focus-visible:ring-primary/35"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subjek *</Label>
                  <div className="relative">
                    <MessageCircle className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Konsultasi Program Asuransi / Manajemen Risiko"
                      className={`h-11 rounded-xl pl-10 focus-visible:ring-primary/35 ${errors.subject ? "border-red-500" : ""}`}
                    />
                  </div>
                  {errors.subject && <p className="text-sm text-red-500">{errors.subject}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Pesan *</Label>
                  <div className="relative">
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Ceritakan kebutuhan proteksi, jenis industri, dan cakupan yang diharapkan..."
                      rows={5}
                      className={`min-h-[140px] rounded-xl focus-visible:ring-primary/35 ${errors.message ? "border-red-500" : ""}`}
                    />
                  </div>
                  {errors.message && <p className="text-sm text-red-500">{errors.message}</p>}
                </div>

                <Button type="submit" variant="gradient" className="w-full h-11" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Kirim Pesan
                    </>
                  )}
                </Button>

                <p className="text-sm text-muted-foreground text-center">* Wajib diisi. Kami akan merespons dalam 1x24 jam.</p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
