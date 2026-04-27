import type { Metadata } from "next"
import Link from "next/link"
import Contact from "@/components/contact"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi PT Caraka Mulia untuk konsultasi pialang asuransi, manajemen risiko, dan pendampingan klaim.",
  alternates: { canonical: "/kontak" },
  openGraph: {
    title: "Kontak",
    description:
      "Hubungi PT Caraka Mulia untuk konsultasi pialang asuransi, manajemen risiko, dan pendampingan klaim.",
    url: "/kontak",
  },
}

export default function KontakPage() {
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
                <BreadcrumbPage>Kontak</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Kontak</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Sampaikan kebutuhan proteksi bisnis Anda. Tim kami siap membantu menyusun program asuransi yang tepat.
          </p>
        </div>
      </section>
      <Contact />
    </>
  )
}

