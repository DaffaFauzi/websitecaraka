import Hero from "@/components/sections/hero"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Gauge, Layers, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="bg-background section-y-tight">
        <div className="container-premium">
          <div className="relative overflow-hidden rounded-[28px] border bg-[linear-gradient(180deg,rgba(2,6,23,0.04),rgba(2,6,23,0.0))] px-6 py-6 elev-1">
            <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_60%)] blur-2xl" />
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.12),transparent_60%)] blur-2xl" />

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-xs font-medium tracking-wide text-muted-foreground">TRUSTED BY</div>
                <div className="mt-1 text-sm font-semibold text-foreground">
                  Dipercaya oleh perusahaan & partner asuransi
                </div>
              </div>
              <div className="text-xs text-muted-foreground">Logo placeholder, ganti dengan logo resmi saat siap.</div>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border bg-background">
              <div className="relative">
                <div className="marquee gap-6 px-6 py-5" style={{ ["--marquee-duration" as never]: "44s" }}>
                  {Array.from({ length: 24 }).map((_, index) => (
                    <div
                      key={index}
                      className="group flex items-center justify-center rounded-2xl border bg-muted/10 px-6 py-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <Image
                        src="/placeholder-logo.svg"
                        alt="Logo partner"
                        width={120}
                        height={36}
                        className="h-7 w-auto opacity-60 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-[1.03]"
                      />
                    </div>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-background">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Framework kerja enterprise
              </div>
              <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
                Dari pemetaan risiko sampai polis dan klaim—dengan alur yang bisa diaudit.
              </h2>
              <p className="mt-4 max-w-2xl text-sm md:text-base text-muted-foreground text-pretty">
                Caraka membantu tim finance, legal, dan operasional menyatukan kebutuhan proteksi dalam program yang rapi:
                scope, market approach, wording, hingga milestone klaim.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Penempatan terukur",
                    body: "Analisis exposure, struktur limit/deductible, negosiasi market, dan rekomendasi coverage.",
                  },
                  {
                    icon: Layers,
                    title: "Dokumen rapi",
                    body: "Checklist, timeline, dan ringkasan keputusan untuk stakeholder lintas fungsi.",
                  },
                  {
                    icon: Gauge,
                    title: "Respons klaim",
                    body: "Milestone pengumpulan dokumen, komunikasi adjuster, dan tracking settlement.",
                  },
                  {
                    icon: Sparkles,
                    title: "Risk advisory",
                    body: "Risk mapping, survey, dan rekomendasi kontrol untuk mengurangi loss frequency.",
                  },
                ].map((i) => (
                  <Card key={i.title} className="rounded-[26px] border bg-background/70 shadow-sm backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.16),rgba(239,68,68,0.10))] ring-1 ring-border/60">
                          <i.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">{i.title}</div>
                          <div className="mt-2 text-sm text-muted-foreground">{i.body}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="gradient" className="h-11 px-6">
                  <Link href="/layanan/konsultasi">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11 px-6">
                  <Link href="/profil/sejarah">Lihat Profil Perusahaan</Link>
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[32px] border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.90),rgba(30,58,138,0.72),rgba(88,28,135,0.48))] p-7 md:p-9 text-white shadow-2xl">
              <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.34),transparent_60%)] blur-3xl" />
              <div className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.22),transparent_60%)] blur-3xl" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.10),transparent_60%)] opacity-50" />

              <div className="text-xs font-medium tracking-wide text-white/70">SNAPSHOT</div>
              <div className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight">Risk Program Canvas</div>
              <div className="mt-3 text-sm text-white/75">
                Struktur ringkas agar stakeholder sepakat sebelum masuk market dan negosiasi.
              </div>

              <div className="mt-7 grid gap-4">
                {[
                  { k: "Scope", v: "Objek pertanggungan + exposure utama" },
                  { k: "Strategy", v: "Market approach + struktur coverage" },
                  { k: "Wording", v: "Klausula kritikal + pengecualian" },
                  { k: "Claims", v: "Milestone dokumen + PIC & SLA" },
                ].map((row) => (
                  <div key={row.k} className="rounded-2xl border border-white/12 bg-white/10 px-5 py-4 backdrop-blur-xl">
                    <div className="text-xs font-medium tracking-wide text-white/65">{row.k.toUpperCase()}</div>
                    <div className="mt-1 text-sm font-semibold">{row.v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-[26px] border border-white/12 bg-white/10 p-6 backdrop-blur-xl">
                <div className="text-xs font-medium tracking-wide text-white/70">NEXT</div>
                <div className="mt-2 text-sm text-white/80">
                  Mulai dari katalog kebutuhan, lalu pilih jalur: placement baru, perpanjangan, atau klaim berjalan.
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Button asChild variant="outline" className="h-11 bg-white/10 text-white border-white/18 hover:bg-white/15 hover:border-white/25">
                    <Link href="/asuransi/cara-beli">Cara Beli</Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11 bg-white/10 text-white border-white/18 hover:bg-white/15 hover:border-white/25">
                    <Link href="/layanan/klaim">Proses Klaim</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-muted/10">
        <div className="container-premium">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div className="rounded-[30px] border bg-background/70 p-8 shadow-sm backdrop-blur-sm">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">KOMPETENSI</div>
              <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">Area proteksi</div>
              <div className="mt-3 text-sm text-muted-foreground">
                Contoh domain yang sering ditangani—disesuaikan dengan industri, aset, dan governance.
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Property & Engineering",
                  "Construction/EAR",
                  "Marine Cargo",
                  "Motor Fleet",
                  "Liability",
                  "Employee Benefit",
                  "Surety & Bond",
                ].map((t) => (
                  <span key={t} className="rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Produk Asuransi",
                  body: "Lihat tipe proteksi yang umum dipakai untuk proyek & operasi.",
                  href: "/asuransi/jenis",
                },
                {
                  title: "Produk Unggulan",
                  body: "Pilihan program yang sering dipilih, lengkap dengan CTA dan detail.",
                  href: "/asuransi/produk-unggulan",
                },
                {
                  title: "Mitra Asuransi",
                  body: "Filter kategori mitra: umum, jiwa, reasuransi, dan lainnya.",
                  href: "/mitra",
                },
                {
                  title: "Pustaka Klausa",
                  body: "Referensi klausula dan ringkasan risiko untuk stakeholder.",
                  href: "/layanan/pustaka",
                },
              ].map((c) => (
                <Link
                  key={c.title}
                  href={c.href}
                  className="group rounded-[30px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-display text-xl font-semibold tracking-tight text-foreground">{c.title}</div>
                      <div className="mt-2 text-sm text-muted-foreground">{c.body}</div>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted/30 ring-1 ring-border/60 transition-all duration-300 group-hover:bg-muted/40 group-hover:scale-[1.03]">
                      <ArrowRight className="h-4 w-4 text-foreground" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
