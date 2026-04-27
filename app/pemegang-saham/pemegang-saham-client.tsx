"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ArrowRight, Building2, HandCoins } from "lucide-react"

export default function PemegangSahamClient() {
  const data = [
    { name: "A", persen: 55 },
    { name: "B", persen: 25 },
    { name: "C", persen: 12 },
    { name: "D", persen: 8 },
  ]

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <HandCoins className="h-3.5 w-3.5 text-primary" />
                Struktur kepemilikan
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Pemegang Saham
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Visual bar chart untuk ringkasan persentase kepemilikan. Data di bawah ini bersifat placeholder dan siap
                diganti sesuai dokumen resmi.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild variant="gradient" size="lg" className="h-11 px-6">
                  <Link href="/legalitas">
                    Lihat Legalitas
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-11 px-6">
                  <Link href="/pengurus">Lihat Pengurus</Link>
                </Button>
              </div>
            </div>

            <Card className="border-border/70 bg-background/70 shadow-sm backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">RINGKASAN</div>
                <div className="mt-3 grid gap-3">
                  <div className="flex items-center justify-between rounded-2xl border bg-muted/10 px-4 py-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <Building2 className="h-4 w-4 text-primary" />
                      Total pemegang saham
                    </div>
                    <div className="font-display text-xl font-semibold text-foreground">{data.length}</div>
                  </div>
                  <div className="rounded-2xl border bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(239,68,68,0.06))] px-4 py-3">
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">CATATAN</div>
                    <div className="mt-1 text-sm text-foreground/90">
                      Untuk kebutuhan vendor onboarding, gunakan dokumen legalitas sebagai rujukan utama.
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div className="rounded-[28px] border bg-background/70 p-6 shadow-sm backdrop-blur-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">CHART</div>
                  <div className="mt-1 font-display text-2xl font-semibold text-foreground">Distribusi Kepemilikan</div>
                </div>
                <div className="text-sm text-muted-foreground">%</div>
              </div>

              <div className="mt-6">
                <ChartContainer
                  className="aspect-[16/8] w-full"
                  config={{
                    persen: { label: "Persentase", color: "hsl(var(--primary))" },
                  }}
                >
                  <ResponsiveContainer>
                    <BarChart data={data} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} width={30} />
                      <ChartTooltip content={<ChartTooltipContent indicator="line" />} cursor={{ fill: "hsl(var(--muted))" }} />
                      <Bar
                        dataKey="persen"
                        radius={[10, 10, 10, 10]}
                        fill="var(--color-persen)"
                        isAnimationActive
                        animationDuration={900}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </div>

            <div className="space-y-4">
              {data.map((d) => (
                <div
                  key={d.name}
                  className="rounded-[22px] border bg-muted/10 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-foreground">Pemegang {d.name}</div>
                    <div className="font-display text-2xl font-semibold text-foreground">{d.persen}%</div>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Representasi placeholder untuk kebutuhan desain. Ganti nama dan persentase sesuai data legal.
                  </div>
                  <div className="mt-5 h-2 w-full rounded-full bg-border/60 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,rgba(59,130,246,0.95),rgba(239,68,68,0.9))]"
                      style={{ width: `${d.persen}%` }}
                    />
                  </div>
                </div>
              ))}
              <Button asChild variant="outline" size="lg" className="h-11 w-full">
                <Link href="/kontak">
                  Minta data resmi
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

