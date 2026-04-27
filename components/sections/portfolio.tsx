"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Portfolio() {
  const products = useMemo(
    () => [
      {
        title: "Asuransi Kendaraan",
        description: "Proteksi kendaraan operasional dengan skema yang rapi dan SLA layanan yang jelas.",
        image: "/inventory-management-dashboard.png",
        tags: ["Fleet", "TLO", "Comprehensive"],
        category: "Individu",
      },
      {
        title: "Asuransi Properti",
        description: "Proteksi aset, pabrik, gudang, dan bisnis interruption berbasis risk survey.",
        image: "/professional-corporate-website.png",
        tags: ["IAR", "Fire", "BI"],
        category: "Korporasi",
      },
      {
        title: "Marine Cargo",
        description: "Proteksi pengiriman barang domestik & internasional dengan opsi ICC sesuai kebutuhan.",
        image: "/modern-ecommerce-interface.png",
        tags: ["ICC(A)", "Transit", "W2W"],
        category: "Korporasi",
      },
      {
        title: "Engineering",
        description: "CAR/EAR, MB, dan program engineering lain yang mengikuti kebutuhan kontrak & operasi.",
        image: "/modern-office-building-background.jpg",
        tags: ["CAR/EAR", "MB", "TPL"],
        category: "Korporasi",
      },
      {
        title: "Risk Management",
        description: "Risk assessment, rekomendasi kontrol, dan roadmap proteksi untuk meningkatkan resilience.",
        image: "/healthcare-analytics-dashboard.png",
        tags: ["Survey", "Advisory", "Governance"],
        category: "Korporasi",
      },
    ],
    [],
  )

  const tabs = ["Semua", "Korporasi", "Individu"] as const
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Semua")

  const filteredProducts = products.filter((p) => activeTab === "Semua" || p.category === activeTab)

  return (
    <section id="produk" className="bg-background section-y scroll-mt-28">
      <div className="container-premium">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
              Produk & Layanan
            </h2>
            <p className="mt-3 text-base md:text-lg text-muted-foreground text-pretty">
              Grid gaya dashboard: ringkas, mudah dipindai, dan langsung ke aksi “Pelajari”.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <Button
                key={tab}
                type="button"
                variant={tab === activeTab ? "default" : "outline"}
                size="sm"
                className="h-9"
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Card
              key={product.title}
              className="group relative overflow-hidden border-border/70 bg-background/70 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.1),rgba(2,6,23,0.06),rgba(2,6,23,0.72))]" />
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_60%_30%,rgba(59,130,246,0.18),transparent_60%)]" />
                <div className="absolute left-4 top-4">
                  <Badge className="bg-white/10 text-white border-white/10 backdrop-blur" variant="outline">
                    {product.category}
                  </Badge>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
                  <div className="rounded-2xl border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-xl">
                    <div className="flex items-center justify-between text-white">
                      <div className="text-sm font-medium">Pelajari detail</div>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-7">
                <h3 className="font-display text-lg font-semibold text-foreground">{product.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground text-pretty">{product.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="mt-6">
                  <Button asChild size="sm" variant="gradient" className="h-9">
                    <Link href="/produk-asuransi">
                      Pelajari
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
