import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen } from "lucide-react"

export const metadata: Metadata = {
  title: "Pustaka Klausa",
  description:
    "Pustaka klausa polis dan istilah umum untuk membantu memahami struktur proteksi, pengecualian, dan ketentuan utama asuransi.",
  alternates: { canonical: "/pustaka-klausa" },
  openGraph: {
    title: "Pustaka Klausa",
    description:
      "Pustaka klausa polis dan istilah umum untuk membantu memahami struktur proteksi, pengecualian, dan ketentuan utama asuransi.",
    url: "/pustaka-klausa",
  },
}

const clauses = [
  {
    key: "deductible",
    title: "Deductible / Risiko Sendiri",
    content:
      "Deductible adalah bagian kerugian yang menjadi tanggungan tertanggung pada setiap kejadian. Besaran deductible memengaruhi premi dan strategi retensi risiko.",
  },
  {
    key: "sum-insured",
    title: "Sum Insured / Nilai Pertanggungan",
    content:
      "Nilai pertanggungan adalah batas maksimal ganti rugi yang dapat dibayarkan penanggung sesuai polis. Penetapan nilai pertanggungan yang tepat membantu menghindari under-insurance.",
  },
  {
    key: "warranty",
    title: "Warranty / Ketentuan Wajib",
    content:
      "Warranty adalah ketentuan yang harus dipenuhi selama masa pertanggungan. Pelanggaran warranty dapat berdampak pada validitas klaim sesuai ketentuan polis.",
  },
  {
    key: "exclusion",
    title: "Exclusion / Pengecualian",
    content:
      "Pengecualian adalah kondisi atau penyebab kerugian yang tidak dijamin oleh polis. Daftar pengecualian perlu dibaca bersama klausul perluasan agar cakupan tidak keliru dipahami.",
  },
  {
    key: "claims-notification",
    title: "Claims Notification / Pemberitahuan Klaim",
    content:
      "Pemberitahuan klaim adalah prosedur pelaporan kejadian kepada penanggung dalam batas waktu tertentu. Pelaporan yang cepat dan lengkap membantu mempercepat proses penanganan klaim.",
  },
]

export default function PustakaKlausaPage() {
  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                Knowledge base
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Pustaka Klausa
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Ringkasan istilah dan klausul umum yang sering muncul pada polis asuransi korporasi.
              </p>
            </div>

            <div className="rounded-[28px] border bg-muted/15 p-7 shadow-sm">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">CTA</div>
              <div className="mt-2 font-display text-2xl font-semibold text-foreground">Butuh wording polis?</div>
              <div className="mt-2 text-sm text-muted-foreground">
                Untuk tender atau review wording, tim kami dapat membantu menyesuaikan klausul sesuai profil risiko.
              </div>
              <div className="mt-5 grid gap-3">
                <Button asChild variant="gradient" className="h-11">
                  <Link href="/konsultasi">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-11">
                  <Link href="/klaim">Lihat Flow Klaim</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-[32px] border bg-background/70 shadow-sm backdrop-blur-sm">
            <div className="grid gap-0 lg:grid-cols-[520px_1fr]">
              <div className="relative h-64 lg:h-full">
                <Image
                  src="/modern-office-building-background.jpg"
                  alt="Featured"
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                  priority={false}
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.78),rgba(2,6,23,0.10))]" />
                <div className="absolute left-6 top-6">
                  <Badge className="bg-white/10 text-white border-white/10 backdrop-blur" variant="outline">
                    Featured
                  </Badge>
                </div>
              </div>
              <div className="p-7 md:p-9">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">ARTIKEL PILIHAN</div>
                <div className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
                  Cara membaca deductible, exclusion, dan warranty tanpa salah tafsir
                </div>
                <p className="mt-3 text-sm md:text-base text-muted-foreground text-pretty">
                  Tiga bagian ini paling sering menimbulkan gap ekspektasi saat klaim. Pahami definisi, contoh, dan dampaknya terhadap premi serta settlement.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Deductible", "Exclusion", "Warranty"].map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full">
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <Button asChild variant="gradient" className="h-11 px-6">
                    <Link href="/konsultasi">
                      Tanya Tim
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11 px-6">
                    <Link href="/berita">Baca Berita</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
            <div className="rounded-[28px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">DAFTAR KLAUSA</div>
                  <div className="mt-1 font-display text-2xl font-semibold text-foreground">Istilah inti</div>
                </div>
                <Badge variant="secondary" className="rounded-full">
                  {clauses.length} item
                </Badge>
              </div>
              <div className="mt-6">
                <Accordion type="single" collapsible className="w-full">
                  {clauses.map((clause) => (
                    <AccordionItem key={clause.key} value={clause.key}>
                      <AccordionTrigger className="text-left">{clause.title}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{clause.content}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 h-fit space-y-4">
              <div className="rounded-[28px] border bg-muted/15 p-7 shadow-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">QUICK CHECK</div>
                <div className="mt-2 font-display text-2xl font-semibold text-foreground">3 hal yang wajib dicek</div>
                <div className="mt-4 space-y-3">
                  {[
                    { t: "Nilai pertanggungan", d: "Hindari under/over insurance." },
                    { t: "Exclusion", d: "Pastikan cause of loss relevan." },
                    { t: "Prosedur klaim", d: "Batas waktu notifikasi & dokumen." },
                  ].map((x) => (
                    <div key={x.t} className="rounded-2xl border bg-background p-4">
                      <div className="font-medium text-foreground">{x.t}</div>
                      <div className="mt-1 text-sm text-muted-foreground">{x.d}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">NEXT</div>
                <div className="mt-2 font-display text-2xl font-semibold text-foreground">Lanjut ke konsultasi</div>
                <div className="mt-2 text-sm text-muted-foreground">
                  Kirim konteks polis/asset, kami bantu review klausul yang paling berdampak.
                </div>
                <div className="mt-5">
                  <Button asChild variant="gradient" className="h-11 w-full">
                    <Link href="/konsultasi">
                      Mulai Konsultasi
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
