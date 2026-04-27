import type { Metadata } from "next"
import Link from "next/link"
import About from "@/components/about"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil PT Caraka Mulia sebagai pialang asuransi dan konsultan manajemen risiko: visi, misi, nilai, dan komitmen layanan.",
  alternates: { canonical: "/tentang-kami" },
  openGraph: {
    title: "Tentang Kami",
    description:
      "Profil PT Caraka Mulia sebagai pialang asuransi dan konsultan manajemen risiko: visi, misi, nilai, dan komitmen layanan.",
    url: "/tentang-kami",
  },
}

export default function TentangKamiPage() {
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
                <BreadcrumbPage>Tentang Kami</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Tentang Kami</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Mengenal PT Caraka Mulia sebagai mitra pialang asuransi dan konsultan manajemen risiko untuk bisnis Anda.
          </p>
        </div>
      </section>
      <About />
    </>
  )
}

