import type { Metadata } from "next"
import Link from "next/link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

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
    <>
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-10">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Pustaka Klausa</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Pustaka Klausa</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Ringkasan istilah dan klausul umum yang sering muncul pada polis asuransi korporasi.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <div>
              <Accordion type="single" collapsible className="w-full">
                {clauses.map((clause) => (
                  <AccordionItem key={clause.key} value={clause.key}>
                    <AccordionTrigger className="text-left">{clause.title}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{clause.content}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <aside className="rounded-xl border bg-background p-6 h-fit">
              <h2 className="text-lg font-semibold text-foreground">Butuh Wording Polis?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Untuk kebutuhan tender atau review wording polis, tim kami dapat membantu menyesuaikan klausul sesuai profil risiko.
              </p>
              <div className="mt-5">
                <Button asChild className="w-full">
                  <Link href="/kontak">Konsultasi Gratis</Link>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

