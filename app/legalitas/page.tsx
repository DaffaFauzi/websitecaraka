import type { Metadata } from "next"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Download, FileText, ShieldCheck } from "lucide-react"

export const metadata: Metadata = {
  title: "Legalitas",
  description: "Dokumen legalitas PT Caraka Mulia untuk mendukung transparansi dan kepercayaan.",
  alternates: { canonical: "/legalitas" },
  openGraph: {
    title: "Legalitas",
    description: "Dokumen legalitas PT Caraka Mulia untuk mendukung transparansi dan kepercayaan.",
    url: "/legalitas",
  },
}

const docs = [
  {
    title: "Akta Pendirian",
    subtitle: "Ringkasan pendirian & perubahan terakhir",
    file: "/docs/legalitas/akta-pendirian.pdf",
    badge: "Perusahaan",
  },
  {
    title: "NIB & Perizinan",
    subtitle: "Nomor Induk Berusaha dan dokumen pendukung",
    file: "/docs/legalitas/nib.pdf",
    badge: "Perizinan",
  },
  {
    title: "NPWP",
    subtitle: "Dokumen pajak perusahaan",
    file: "/docs/legalitas/npwp.pdf",
    badge: "Pajak",
  },
  {
    title: "Sertifikasi & Keanggotaan",
    subtitle: "Sertifikasi internal dan afiliasi",
    file: "/docs/legalitas/sertifikasi.pdf",
    badge: "Compliance",
  },
]

export default function LegalitasPage() {
  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                Transparansi & compliance
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Legalitas
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Dokumen legalitas disajikan dalam format download center agar mudah diakses oleh tim procurement,
                finance, maupun risk management.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild variant="gradient" size="lg" className="h-11 px-6">
                <Link href="/konsultasi">
                  Konsultasi Gratis
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 px-6">
                <Link href="/sejarah">Lihat Sejarah</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
            <div className="grid gap-4">
              {docs.map((doc) => (
                <Card
                  key={doc.title}
                  className="group border-border/70 bg-background/70 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <CardContent className="p-7">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(239,68,68,0.10))] ring-1 ring-border/60 transition-transform duration-300 group-hover:scale-[1.05]">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="font-display text-xl font-semibold text-foreground">{doc.title}</div>
                            <Badge variant="secondary" className="rounded-full">
                              {doc.badge}
                            </Badge>
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground">{doc.subtitle}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button asChild variant="outline" size="sm" className="h-9">
                          <a href={doc.file} download>
                            <Download className="h-4 w-4" />
                            Download
                          </a>
                        </Button>
                        <Button asChild variant="ghost" size="sm" className="h-9 text-primary">
                          <a href={doc.file} target="_blank" rel="noreferrer">
                            Buka
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <aside className="lg:sticky lg:top-28 h-fit">
              <div className="rounded-[26px] border bg-muted/15 p-7 shadow-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">DOWNLOAD CENTER</div>
                <div className="mt-2 font-display text-2xl font-semibold text-foreground text-balance">
                  Butuh dokumen untuk onboarding vendor?
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Jika Anda memerlukan versi terbaru atau dokumen tambahan (contoh: company profile, surat penunjukan,
                  dll.), hubungi tim kami.
                </p>
                <div className="mt-6 grid gap-3">
                  <Button asChild variant="gradient" className="h-11">
                    <Link href="/kontak">
                      Hubungi Tim
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11">
                    <Link href="/pustaka-klausa">Baca Pustaka</Link>
                  </Button>
                </div>
                <div className="mt-6 rounded-2xl border bg-background p-4">
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">CATATAN</div>
                  <div className="mt-2 text-sm text-foreground/90">
                    Link file masih placeholder. Saat dokumen final siap, tinggal unggah ke folder publik.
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

