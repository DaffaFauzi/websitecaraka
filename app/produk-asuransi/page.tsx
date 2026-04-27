import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Building2, Factory, Ship, Sparkles, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Produk Asuransi",
  description:
    "Ragam produk asuransi yang ditangani PT Caraka Mulia: konstruksi, kendaraan, properti, marine cargo, engineering, dan lainnya.",
  alternates: { canonical: "/produk-asuransi" },
  openGraph: {
    title: "Produk Asuransi",
    description:
      "Ragam produk asuransi yang ditangani PT Caraka Mulia: konstruksi, kendaraan, properti, marine cargo, engineering, dan lainnya.",
    url: "/produk-asuransi",
  },
}

export default function ProdukAsuransiPage() {
  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="relative overflow-hidden rounded-[36px] border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.86),rgba(30,58,138,0.78),rgba(88,28,135,0.55))] p-8 md:p-10 text-white shadow-2xl">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.34),transparent_60%)] blur-3xl" />
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.22),transparent_60%)] blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.10),transparent_60%)] opacity-50" />

            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-white/90" />
                  Katalog proteksi
                </div>
                <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">
                  Produk Asuransi
                </h1>
                <p className="mt-4 max-w-2xl text-sm md:text-base text-white/75 text-pretty">
                  Produk bukan hanya “jenis polis”. Kami menyusunnya sebagai program: scope, limit, deductible, wording,
                  dan skema klaim.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/12 bg-white/10 p-6 backdrop-blur-xl">
                <div className="text-xs font-medium tracking-wide text-white/70">NAVIGASI</div>
                <div className="mt-4 grid gap-2">
                  {[
                    { href: "/asuransi/jenis", label: "Jenis Produk" },
                    { href: "/asuransi/produk-unggulan", label: "Produk Unggulan" },
                    { href: "/asuransi/cara-beli", label: "Cara Beli" },
                    { href: "/asuransi/pembayaran", label: "Pembayaran" },
                  ].map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-sm transition-all duration-300 hover:bg-white/15"
                    >
                      <span className="font-semibold">{l.label}</span>
                      <ArrowRight className="h-4 w-4 text-white/85 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-background">
        <div className="container-premium">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="rounded-[30px] border bg-muted/10 p-8 shadow-sm">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">CARA PILIH</div>
              <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
                Mulai dari exposure
              </div>
              <div className="mt-3 text-sm text-muted-foreground">
                Tentukan objek pertanggungan, lokasi, nilai, dan skenario loss. Baru setelah itu masuk ke struktur
                coverage dan wording.
              </div>

              <div className="mt-7 grid gap-3">
                {[
                  { k: "Aset", v: "Properti, mesin, stok, kendaraan, proyek" },
                  { k: "Operasi", v: "Supply chain, liability, tenaga kerja" },
                  { k: "Kontrak", v: "Persyaratan owner/lender, risk allocation" },
                  { k: "Klaim", v: "Dokumen wajib, SLA, PIC, milestone" },
                ].map((row) => (
                  <div key={row.k} className="rounded-[22px] border bg-background/70 px-5 py-4 shadow-sm">
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">{row.k.toUpperCase()}</div>
                    <div className="mt-1 text-sm font-semibold text-foreground">{row.v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="gradient" className="h-11 px-6">
                  <Link href="/layanan/konsultasi">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11 px-6">
                  <Link href="/asuransi/jenis">Lihat Jenis Produk</Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  icon: Building2,
                  title: "Properti & Engineering",
                  body: "Property all risks, machinery breakdown, business interruption.",
                  href: "/asuransi/jenis",
                },
                {
                  icon: Factory,
                  title: "Konstruksi",
                  body: "CAR/EAR, TPL, erection, proyek infrastruktur.",
                  href: "/asuransi/jenis",
                },
                {
                  icon: Ship,
                  title: "Marine",
                  body: "Cargo, hull, transit, warehouse-to-warehouse.",
                  href: "/asuransi/jenis",
                },
                {
                  icon: Truck,
                  title: "Kendaraan",
                  body: "Fleet, comprehensive, pengelolaan klaim operasional.",
                  href: "/asuransi/jenis",
                },
              ].map((c) => (
                <Link
                  key={c.title}
                  href={c.href}
                  className="group rounded-[30px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground">
                        <c.icon className="h-4 w-4 text-primary" />
                        DOMAIN
                      </div>
                      <div className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground">{c.title}</div>
                      <div className="mt-2 text-sm text-muted-foreground">{c.body}</div>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted/30 ring-1 ring-border/60 transition-all duration-300 group-hover:bg-muted/40 group-hover:scale-[1.03]">
                      <ArrowRight className="h-4 w-4 text-foreground" />
                    </div>
                  </div>
                </Link>
              ))}

              <Card className="md:col-span-2 rounded-[30px] border bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(239,68,68,0.06))] shadow-sm">
                <CardContent className="p-8">
                  <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div>
                      <div className="text-xs font-medium tracking-wide text-muted-foreground">PRODUK UNGGULAN</div>
                      <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
                        Butuh contoh paket program?
                      </div>
                      <div className="mt-2 text-sm text-muted-foreground">
                        Lihat program yang sering dipilih, lengkap dengan highlight manfaat dan CTA.
                      </div>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                      <Button asChild variant="outline" className="h-11 px-6">
                        <Link href="/asuransi/produk-unggulan">Buka Produk Unggulan</Link>
                      </Button>
                      <Button asChild variant="gradient" className="h-11 px-6">
                        <Link href="/asuransi/cara-beli">
                          Mulai Proses
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
