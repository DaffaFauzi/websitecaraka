"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ArrowRight, Filter } from "lucide-react"
import { cn } from "@/lib/utils"

type Partner = {
  name: string
  category: "Asuransi Umum" | "Asuransi Jiwa" | "Reasuransi" | "Syariah"
  note: string
}

export default function MitraClient() {
  const partners: Partner[] = useMemo(
    () => [
      { name: "Partner Alpha", category: "Asuransi Umum", note: "Property, engineering, marine cargo." },
      { name: "Partner Beta", category: "Asuransi Umum", note: "Fleet, liability, industrial all risk." },
      { name: "Partner Gamma", category: "Asuransi Jiwa", note: "Group life, medical, employee benefit." },
      { name: "Partner Delta", category: "Syariah", note: "Produk syariah sesuai kebutuhan program." },
      { name: "Partner Epsilon", category: "Reasuransi", note: "Support capacity untuk program besar." },
      { name: "Partner Zeta", category: "Asuransi Jiwa", note: "Kesehatan korporasi dan rider." },
      { name: "Partner Eta", category: "Asuransi Umum", note: "Konstruksi dan engineering." },
      { name: "Partner Theta", category: "Reasuransi", note: "Treaty / facultative." },
    ],
    [],
  )

  const categories = ["Semua", "Asuransi Umum", "Asuransi Jiwa", "Reasuransi", "Syariah"] as const
  const [active, setActive] = useState<(typeof categories)[number]>("Semua")

  const filtered = partners.filter((p) => active === "Semua" || p.category === active)

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[1fr_440px] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <Filter className="h-3.5 w-3.5 text-primary" />
                Filter kategori
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Mitra
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Daftar mitra ditampilkan dalam format “logo wall” premium dengan filter kategori agar tidak monoton.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                  <Link href="/konsultasi">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-11 px-6">
                  <Link href="/layanan">Lihat Layanan</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-[28px] border bg-muted/15 p-7 shadow-sm">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">FILTER</div>
              <div className="mt-3">
                <ToggleGroup
                  type="single"
                  value={active}
                  onValueChange={(v) => setActive((v as typeof active) || "Semua")}
                  className="flex flex-wrap justify-start gap-2"
                >
                  {categories.map((c) => (
                    <ToggleGroupItem
                      key={c}
                      value={c}
                      className="rounded-full px-4 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                    >
                      {c}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
              <div className="mt-5 rounded-2xl border bg-background p-4">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">HASIL</div>
                <div className="mt-1 text-sm text-foreground/90">{filtered.length} mitra ditampilkan</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p, idx) => (
              <div
                key={p.name}
                className={cn(
                  "group relative overflow-hidden rounded-[26px] border bg-background/70 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl",
                )}
                style={{ transitionDelay: `${idx * 30}ms` }}
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.16),transparent_62%),radial-gradient(circle_at_80%_30%,rgba(239,68,68,0.10),transparent_62%)]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 rounded-2xl border bg-muted/10 flex items-center justify-center">
                      <Image src="/placeholder-logo.svg" alt={`Logo ${p.name}`} width={26} height={26} className="opacity-70" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{p.name}</div>
                      <div className="text-xs text-muted-foreground">{p.category}</div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="rounded-full">
                    {p.category.split(" ")[1] ?? "Partner"}
                  </Badge>
                </div>
                <div className="mt-5 text-sm text-muted-foreground">{p.note}</div>
                <div className="mt-5 h-px w-full bg-border/70" />
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">Status</div>
                  <div className="text-xs font-medium text-foreground">Aktif</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-[28px] border bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(239,68,68,0.06))] p-7 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-xs font-medium tracking-wide text-muted-foreground">NEXT</div>
                <div className="mt-1 font-display text-2xl font-semibold text-foreground text-balance">
                  Ingin placement yang lebih efisien?
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  Kami bantu menyusun underwriting story dan nego market berbasis data.
                </div>
              </div>
              <Button asChild variant="gradient" size="lg" className="h-11 px-6">
                <Link href="/konsultasi">
                  Mulai Konsultasi
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

