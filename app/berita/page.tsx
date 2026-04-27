import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Flame, Layers } from "lucide-react"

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
  const featured = posts[0]!
  const categories = ["All", "Construction", "Risk Survey", "Claims", "Employee Benefit"] as const
  const trending = [posts[2]!, posts[1]!]

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <Flame className="h-3.5 w-3.5 text-primary" />
                Sidebar trending + kategori
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Berita
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Insight terbaru seputar risiko bisnis, penempatan asuransi, dan best practice pendampingan klaim.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                <Link href="/konsultasi">
                  Konsultasi Gratis
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 px-6">
                <Link href="/pustaka-klausa">Pustaka</Link>
              </Button>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-[32px] border bg-background/70 shadow-sm backdrop-blur-sm">
            <div className="grid gap-0 lg:grid-cols-[560px_1fr]">
              <div className="relative h-72 lg:h-full">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                  priority={false}
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.78),rgba(2,6,23,0.05))]" />
                <div className="absolute left-6 top-6">
                  <Badge className="bg-white/10 text-white border-white/10 backdrop-blur" variant="outline">
                    Featured
                  </Badge>
                </div>
              </div>
              <div className="p-7 md:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="rounded-full">
                    {featured.category}
                  </Badge>
                  <div className="text-xs text-muted-foreground">
                    {new Date(featured.date).toLocaleDateString("id-ID")}
                  </div>
                </div>
                <h2 className="mt-3 font-display text-2xl md:text-3xl font-semibold tracking-tight text-foreground text-balance">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm md:text-base text-muted-foreground text-pretty">{featured.excerpt}</p>
                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <Button asChild variant="gradient" className="h-11 px-6">
                    <Link href={`/berita/${featured.slug}`}>
                      Baca Featured
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11 px-6">
                    <Link href="/klaim">Flow Klaim</Link>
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
            <div className="grid gap-6 md:grid-cols-2">
              {posts.slice(1).map((post) => (
                <Card key={post.slug} className="group overflow-hidden rounded-[28px] border bg-background/70 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                  <div className="relative h-48">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      priority={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    <div className="absolute left-4 top-4">
                      <Badge className="bg-background/90 text-foreground">{post.category}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="text-xs text-muted-foreground">{new Date(post.date).toLocaleDateString("id-ID")}</div>
                    <h3 className="mt-2 text-lg font-semibold text-foreground leading-snug">{post.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
                    <div className="mt-5">
                      <Button asChild variant="outline" className="w-full h-11">
                        <Link href={`/berita/${post.slug}`}>Baca Selengkapnya</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <aside className="lg:sticky lg:top-28 h-fit space-y-4">
              <div className="rounded-[28px] border bg-muted/15 p-7 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground">
                  <Layers className="h-4 w-4 text-primary" />
                  KATEGORI
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <Button key={c} variant="outline" className="h-10 rounded-full px-4">
                      {c}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground">
                  <Flame className="h-4 w-4 text-primary" />
                  TRENDING
                </div>
                <div className="mt-4 grid gap-3">
                  {trending.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/berita/${t.slug}`}
                      className="rounded-[22px] border bg-muted/10 px-5 py-4 transition-all hover:-translate-y-0.5 hover:bg-muted/15"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-medium text-foreground line-clamp-2">{t.title}</div>
                        <Badge variant="secondary" className="rounded-full">
                          {t.category}
                        </Badge>
                      </div>
                      <div className="mt-2 text-xs text-muted-foreground">{new Date(t.date).toLocaleDateString("id-ID")}</div>
                    </Link>
                  ))}
                </div>
                <div className="mt-6">
                  <Button asChild variant="gradient" className="h-11 w-full">
                    <Link href="/konsultasi">
                      Konsultasi Gratis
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
