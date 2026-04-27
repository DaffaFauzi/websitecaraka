import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

type PageProps = { params: { slug: string } }

const titleFromSlug = (slug: string) =>
  slug
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ")

export function generateMetadata({ params }: PageProps): Metadata {
  const title = titleFromSlug(params.slug)
  const description = `Artikel: ${title} — insight manajemen risiko dan pialang asuransi dari PT Caraka Mulia.`

  return {
    title,
    description,
    alternates: { canonical: `/berita/${params.slug}` },
    openGraph: { title, description, url: `/berita/${params.slug}` },
  }
}

export default function BeritaDetailPage({ params }: PageProps) {
  const title = titleFromSlug(params.slug)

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
                <BreadcrumbLink asChild>
                  <Link href="/berita">Berita</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">{title}</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Konten artikel dapat diisi dari sumber internal perusahaan. Halaman ini sudah siap untuk SEO dan struktur
            corporate blog.
          </p>
          <div className="mt-6 flex gap-3">
            <Button asChild variant="outline">
              <Link href="/berita">Kembali ke Berita</Link>
            </Button>
            <Button asChild>
              <Link href="/kontak">Konsultasi Gratis</Link>
            </Button>
          </div>
        </div>
      </section>

      <article className="py-14">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-xl font-semibold text-foreground">Ringkasan</h2>
            <p className="mt-3 text-muted-foreground">
              Artikel ini membahas praktik terbaik seputar identifikasi risiko, struktur penutupan asuransi, serta hal
              penting yang perlu diperhatikan untuk memastikan perlindungan sesuai kebutuhan bisnis.
            </p>
            <h2 className="mt-10 text-xl font-semibold text-foreground">Poin Penting</h2>
            <ul className="mt-4 space-y-2 text-muted-foreground list-disc pl-5">
              <li>Definisikan eksposur risiko dan prioritas proteksi sejak awal.</li>
              <li>Pastikan wording, limit, deductible, dan klausul utama sesuai kontrak.</li>
              <li>Siapkan proses klaim yang rapi untuk mempercepat settlement.</li>
            </ul>
          </div>
        </div>
      </article>
    </>
  )
}

