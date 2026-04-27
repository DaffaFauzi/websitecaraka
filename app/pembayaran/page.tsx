import type { Metadata } from "next"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Pembayaran",
  description: "Kanal pembayaran dengan logo bank dan hover glow untuk pengalaman premium.",
  alternates: { canonical: "/pembayaran" },
  openGraph: {
    title: "Pembayaran",
    description: "Kanal pembayaran dengan logo bank dan hover glow untuk pengalaman premium.",
    url: "/pembayaran",
  },
}

const banks = [
  { name: "BCA", note: "Transfer bank" },
  { name: "Mandiri", note: "Transfer bank" },
  { name: "BNI", note: "Transfer bank" },
  { name: "BRI", note: "Transfer bank" },
  { name: "Permata", note: "Transfer bank" },
  { name: "CIMB", note: "Transfer bank" },
]

export default function PembayaranPage() {
  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Logo + hover glow
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Pembayaran
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Daftar kanal pembayaran untuk proses penutupan/renewal. Logo bersifat placeholder, siap diganti sesuai bank.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                <Link href="/konsultasi">
                  Konsultasi Gratis
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 px-6">
                <Link href="/cara-beli">Cara Beli</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-6 lg:grid-cols-[1fr_420px] lg:items-start">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {banks.map((bank, idx) => (
                <div
                  key={bank.name}
                  className={cn(
                    "group relative overflow-hidden rounded-[26px] border bg-background/70 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl",
                  )}
                  style={{ transitionDelay: `${idx * 40}ms` }}
                >
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_40%_20%,rgba(59,130,246,0.22),transparent_60%),radial-gradient(circle_at_80%_30%,rgba(239,68,68,0.14),transparent_62%)]" />
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="relative h-12 w-12 rounded-2xl border bg-muted/10 flex items-center justify-center shadow-sm">
                        <Image src="/placeholder-logo.svg" alt={`Logo ${bank.name}`} width={28} height={28} className="opacity-70" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{bank.name}</div>
                        <div className="text-xs text-muted-foreground">{bank.note}</div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="rounded-full">
                      Aktif
                    </Badge>
                  </div>
                  <div className="mt-5 h-px w-full bg-border/70" />
                  <div className="mt-4 text-sm text-muted-foreground">
                    Hover card ini untuk melihat glow. Untuk rekening tujuan, gunakan invoice/konfirmasi dari tim Caraka.
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:sticky lg:top-28 h-fit">
              <div className="rounded-[28px] border bg-muted/15 p-7 shadow-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">INSTRUKSI</div>
                <div className="mt-2 font-display text-2xl font-semibold text-foreground text-balance">
                  Pembayaran selalu berdasarkan invoice resmi
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Untuk keamanan, tim kami akan mengirimkan invoice dan detail rekening resmi. Jika ada perubahan, selalu
                  dikonfirmasi lewat kanal komunikasi resmi.
                </p>
                <div className="mt-6 grid gap-3">
                  <Button asChild variant="gradient" className="h-11">
                    <Link href="/kontak">
                      Konfirmasi Invoice
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11">
                    <Link href="/legalitas">Lihat Legalitas</Link>
                  </Button>
                </div>
                <div className="mt-6 rounded-2xl border bg-background p-4">
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">CATATAN</div>
                  <div className="mt-2 text-sm text-foreground/90">
                    Halaman ini menampilkan daftar kanal, bukan nomor rekening. Hindari risiko fraud.
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}

