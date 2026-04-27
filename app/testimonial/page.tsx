import type { Metadata } from "next"
import Link from "next/link"
import Testimonials from "@/components/testimonials"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata: Metadata = {
  title: "Testimonial",
  description:
    "Testimonial klien PT Caraka Mulia terkait layanan pialang asuransi, manajemen risiko, dan pendampingan klaim.",
  alternates: { canonical: "/testimonial" },
  openGraph: {
    title: "Testimonial",
    description:
      "Testimonial klien PT Caraka Mulia terkait layanan pialang asuransi, manajemen risiko, dan pendampingan klaim.",
    url: "/testimonial",
  },
}

export default function TestimonialPage() {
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
                <BreadcrumbPage>Testimonial</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Testimonial</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Cerita klien tentang proses yang lebih rapi, perlindungan yang tepat, dan dukungan klaim yang responsif.
          </p>
        </div>
      </section>
      <Testimonials />
    </>
  )
}

