import type { Metadata } from "next"
import Link from "next/link"
import Portfolio from "@/components/portfolio"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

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
                <BreadcrumbPage>Produk Asuransi</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Produk Asuransi</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Pilihan solusi proteksi sesuai profil risiko industri dan kebutuhan operasional perusahaan.
          </p>
        </div>
      </section>
      <Portfolio />
    </>
  )
}

