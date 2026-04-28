"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FileSignature, HeartPulse, Shield, ShieldCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const items = [
  {
    title: "Asuransi Properti",
    lead: "Proteksi aset + business interruption berbasis risk survey.",
    image: "/visual/property-assets.svg",
    tags: ["IAR", "Fire", "BI"],
    href: "/produk-asuransi",
  },
  {
    title: "Engineering (CAR/EAR)",
    lead: "Program konstruksi/engineering sesuai kontrak & kebutuhan proyek.",
    image: "/visual/construction-project.svg",
    tags: ["CAR/EAR", "TPL", "MB"],
    href: "/produk-asuransi",
  },
  {
    title: "Marine Cargo",
    lead: "Proteksi pengiriman domestik & internasional dengan ICC yang tepat.",
    image: "/visual/marine-cargo.svg",
    tags: ["ICC(A)", "W2W", "Transit"],
    href: "/produk-asuransi",
  },
  {
    title: "Kendaraan & Fleet",
    lead: "Skema proteksi kendaraan operasional dengan SLA layanan.",
    image: "/visual/vehicle-fleet.svg",
    tags: ["Comprehensive", "TLO", "Fleet"],
    href: "/produk-asuransi",
  },
]

export default function ProdukClient() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })
  const { ref: listRef, isVisible: listVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.12 })

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div
            ref={heroRef}
            className={`grid gap-10 lg:grid-cols-[1fr_460px] lg:items-end transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <Shield className="h-3.5 w-3.5 text-primary" />
                Katalog produk
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Produk Asuransi
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Interaktif, sales-driven, dan tetap corporate: hover untuk membuka layer detail + CTA.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[28px] border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.86),rgba(30,58,138,0.78),rgba(88,28,135,0.55))] p-7 text-white shadow-2xl">
              <div className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.26),transparent_60%)] blur-3xl" />
              <div className="pointer-events-none absolute -left-24 -bottom-24 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.18),transparent_60%)] blur-3xl" />

              <div className="text-xs font-medium tracking-wide text-white/70">REKOMENDASI</div>
              <div className="mt-2 font-display text-2xl font-semibold tracking-tight">Mulai dari profiling risiko</div>
              <div className="mt-2 text-sm text-white/75">
                Dengan profil risiko yang jelas, coverage jadi tepat: tidak underinsured, tidak overpay.
              </div>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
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
                  <Link href="/produk-unggulan">Produk Unggulan</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y-tight bg-muted/10">
        <div className="container-premium">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">JENIS ASURANSI</div>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
                Pilih kategori yang sesuai kebutuhan
              </h2>
              <p className="mt-3 text-sm md:text-base text-muted-foreground text-pretty">
                Tiga kategori utama agar scope, wording, dan strategi penempatan lebih terarah sejak awal.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Asuransi Umum",
                icon: ShieldCheck,
                desc: "Proteksi aset & operasional: properti, engineering, marine, kendaraan, dan liability.",
                image: "/visual/insurance-umum.svg",
                href: "/produk-asuransi",
                accent:
                  "from-blue-500/10 via-transparent to-blue-500/5 hover:border-blue-500/30 hover:ring-blue-500/20",
              },
              {
                title: "Asuransi Kesehatan",
                icon: HeartPulse,
                desc: "Program benefit karyawan: rawat inap, rawat jalan, dan pengelolaan claim ratio.",
                image: "/visual/insurance-kesehatan.svg",
                href: "/layanan/konsultasi",
                accent:
                  "from-emerald-500/10 via-transparent to-emerald-500/5 hover:border-emerald-500/30 hover:ring-emerald-500/20",
              },
              {
                title: "Penjaminan",
                icon: FileSignature,
                desc: "Surety bond & bank guarantee untuk proyek: bid bond, performance, advance payment.",
                image: "/visual/penjaminan.svg",
                href: "/produk-asuransi",
                accent:
                  "from-violet-500/10 via-transparent to-violet-500/5 hover:border-violet-500/30 hover:ring-violet-500/20",
              },
            ].map((c) => (
              <Link
                key={c.title}
                href={c.href}
                className={`group rounded-[28px] border bg-background/70 backdrop-blur-sm shadow-sm transition-all duration-[520ms] hover:-translate-y-1 hover:shadow-2xl hover:ring-1 ${c.accent}`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                        <c.icon className="h-3.5 w-3.5 text-primary" />
                        KATEGORI
                      </div>
                      <div className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">{c.title}</div>
                      <div className="mt-2 text-sm text-muted-foreground">{c.desc}</div>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted/30 ring-1 ring-border/60 transition-all duration-[520ms] group-hover:scale-[1.04] group-hover:bg-muted/40">
                      <ArrowRight className="h-4 w-4 text-foreground" />
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="media-frame rounded-[24px]">
                    <div className="relative h-44">
                      <Image
                        src={c.image}
                        alt={`${c.title} - ilustrasi`}
                        fill
                        sizes="(min-width: 768px) 360px, 100vw"
                        className="object-cover media-zoom"
                        loading="lazy"
                      />
                      <div className="media-dim" />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-2 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">
                          Lihat detail & konsultasi
                          <ArrowRight className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div ref={listRef} className="grid gap-4">
            {items.map((item, index) => (
              <div
                key={item.title}
                className={`group relative overflow-hidden rounded-[28px] border bg-background/70 backdrop-blur-sm interactive-card hover-glow ${
                  listVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{
                  transitionDelay: listVisible ? `${120 + index * 90}ms` : "0ms",
                }}
              >
                <div className="grid gap-0 lg:grid-cols-[420px_1fr]">
                  <div className="media-frame h-56 rounded-none border-0 border-r lg:h-full lg:rounded-l-[28px] lg:rounded-r-none lg:border-r">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 420px, 100vw"
                      className="object-cover media-zoom"
                      loading="lazy"
                    />
                    <div className="media-dim" />
                    <div className="absolute left-6 top-6">
                      <Badge className="bg-white/10 text-white border-white/10 backdrop-blur" variant="outline">
                        Hover untuk detail
                      </Badge>
                    </div>
                  </div>

                  <div className="relative p-7 lg:p-10">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <div className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
                          {item.title}
                        </div>
                        <div className="mt-2 text-sm md:text-base text-muted-foreground">{item.lead}</div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tags.map((t) => (
                            <Badge key={t} variant="secondary" className="rounded-full">
                              {t}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="hidden md:flex flex-col items-end gap-2">
                        <div className="h-10 w-10 rounded-2xl border bg-muted/20 flex items-center justify-center text-primary transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[-6deg] group-hover:scale-[1.06]">
                          <ArrowRight className="h-5 w-5" />
                        </div>
                        <div className="text-xs text-muted-foreground">CTA</div>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-3 md:grid-cols-3">
                      {["Coverage", "Klausul", "Dokumen"].map((k) => (
                        <div key={k} className="rounded-2xl border bg-muted/10 px-4 py-3">
                          <div className="text-xs font-medium tracking-wide text-muted-foreground">{k}</div>
                          <div className="mt-1 text-sm text-foreground/90">Ringkas & jelas</div>
                        </div>
                      ))}
                    </div>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0 translate-y-6 opacity-0 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-auto group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="pointer-events-auto border-t bg-background/80 backdrop-blur-sm px-7 py-5 lg:px-10">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="text-sm text-muted-foreground">
                            Buka halaman detail untuk perbandingan dan CTA yang lebih spesifik.
                          </div>
                          <Button asChild variant="gradient" className="h-11 px-6">
                            <Link href={item.href}>
                              Lihat Detail
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="mt-8 md:hidden">
                      <Button asChild variant="gradient" className="h-11 w-full">
                        <Link href={item.href}>
                          Lihat Detail
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
