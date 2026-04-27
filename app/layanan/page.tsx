import type { Metadata } from "next"
import Link from "next/link"
import Services from "@/components/services"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan PT Caraka Mulia mencakup konsultasi manajemen risiko, penempatan asuransi, negosiasi polis, dan pendampingan klaim.",
  alternates: { canonical: "/layanan" },
  openGraph: {
    title: "Layanan",
    description:
      "Layanan PT Caraka Mulia mencakup konsultasi manajemen risiko, penempatan asuransi, negosiasi polis, dan pendampingan klaim.",
    url: "/layanan",
  },
}

export default function LayananPage() {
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
                <BreadcrumbPage>Layanan</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Layanan</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Pendekatan menyeluruh untuk identifikasi risiko, penyusunan program proteksi, dan dukungan klaim yang cepat.
          </p>
        </div>
      </section>
      <Services />
    </>
  )
}

