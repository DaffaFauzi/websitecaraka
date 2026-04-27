import type { Metadata } from "next"
import Link from "next/link"
import Team from "@/components/team"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata: Metadata = {
  title: "Tenaga Ahli",
  description:
    "Tenaga ahli PT Caraka Mulia terdiri dari profesional asuransi dan konsultan risiko yang berpengalaman dalam penempatan polis dan pendampingan klaim.",
  alternates: { canonical: "/tenaga-ahli" },
  openGraph: {
    title: "Tenaga Ahli",
    description:
      "Tenaga ahli PT Caraka Mulia terdiri dari profesional asuransi dan konsultan risiko yang berpengalaman dalam penempatan polis dan pendampingan klaim.",
    url: "/tenaga-ahli",
  },
}

export default function TenagaAhliPage() {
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
                <BreadcrumbPage>Tenaga Ahli</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Tenaga Ahli</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Pendampingan berbasis pengalaman industri untuk memastikan program proteksi dan proses klaim berjalan efektif.
          </p>
        </div>
      </section>
      <Team />
    </>
  )
}

