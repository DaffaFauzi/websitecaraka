import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata: Metadata = {
  title: "Berita",
  description:
    "Berita, insight, dan pembaruan seputar manajemen risiko, pialang asuransi, serta penanganan klaim dari PT Caraka Mulia.",
  alternates: { canonical: "/berita" },
  openGraph: {
    title: "Berita",
    description:
      "Berita, insight, dan pembaruan seputar manajemen risiko, pialang asuransi, serta penanganan klaim dari PT Caraka Mulia.",
    url: "/berita",
  },
}

const posts = [
  {
    slug: "memahami-program-asuransi-konstruksi",
    title: "Memahami Program Asuransi Konstruksi untuk Proyek Skala Besar",
    date: "2026-02-12",
    category: "Construction",
    excerpt:
      "Gambaran ringkas CAR/EAR, risiko umum di proyek konstruksi, dan cara memastikan cakupan polis sesuai kebutuhan tender dan kontrak.",
    image: "/modern-office-building-background.jpg",
  },
  {
    slug: "risk-survey-untuk-properti-dan-pabrik",
    title: "Risk Survey untuk Properti & Pabrik: Apa yang Dievaluasi?",
    date: "2026-01-28",
    category: "Risk Survey",
    excerpt:
      "Mulai dari proteksi kebakaran, tata letak, proses produksi, hingga prosedur K3. Kenali data yang dibutuhkan untuk underwriting.",
    image: "/professional-corporate-website.png",
  },
  {
    slug: "strategi-klaim-yang-efektif",
    title: "Strategi Klaim yang Efektif: Dokumen, Timeline, dan Negosiasi",
    date: "2026-01-10",
    category: "Claims",
    excerpt:
      "Checklist praktis persiapan klaim agar proses lebih cepat, mulai dari pemberitahuan awal, bukti pendukung, hingga settlement.",
    image: "/inventory-management-dashboard.png",
  },
]

export default function BeritaPage() {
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
                <BreadcrumbPage>Berita</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Berita</h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Insight terbaru seputar risiko bisnis, penempatan asuransi, dan best practice pendampingan klaim.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Card key={post.slug} className="group overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute left-4 top-4">
                    <Badge className="bg-background/90 text-foreground">{post.category}</Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="text-xs text-muted-foreground">{new Date(post.date).toLocaleDateString("id-ID")}</div>
                  <h2 className="mt-2 text-lg font-semibold text-foreground leading-snug">{post.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
                  <div className="mt-5">
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/berita/${post.slug}`}>Baca Selengkapnya</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

