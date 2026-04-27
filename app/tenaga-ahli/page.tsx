import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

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
    <div className="bg-background">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(59,130,246,0.12),transparent_55%),radial-gradient(circle_at_82%_20%,rgba(239,68,68,0.10),transparent_60%)]" />
        <div className="container-premium pt-16 md:pt-20 pb-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Skill tags color-coded
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Tenaga Ahli
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Tim ahli Caraka menggabungkan risk advisory, placement, dan klaim. Tiap skill ditandai warna untuk cepat membaca kompetensi.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                  <Link href="/konsultasi">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-11 px-6">
                  <Link href="/pengurus">Lihat Pengurus</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-[28px] border bg-muted/15 p-7 shadow-sm">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">LEGEND</div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge className="rounded-full bg-blue-600/10 text-blue-700 dark:text-blue-300 border-blue-600/15" variant="outline">
                  Risk Survey
                </Badge>
                <Badge className="rounded-full bg-violet-600/10 text-violet-700 dark:text-violet-300 border-violet-600/15" variant="outline">
                  Placement
                </Badge>
                <Badge className="rounded-full bg-rose-600/10 text-rose-700 dark:text-rose-300 border-rose-600/15" variant="outline">
                  Claims
                </Badge>
                <Badge className="rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-300 border-emerald-600/15" variant="outline">
                  Compliance
                </Badge>
                <Badge className="rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/15" variant="outline">
                  Analytics
                </Badge>
              </div>
              <div className="mt-5 text-sm text-muted-foreground">
                Gunakan legend ini untuk membaca fokus tiap profil dalam 3–5 detik.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-[28px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">EXPERTISE MAP</div>
              <div className="mt-2 font-display text-2xl font-semibold text-foreground">Kompetensi inti</div>
              <p className="mt-3 text-sm text-muted-foreground">
                Kombinasi skill yang sering muncul dalam program korporasi. Warna menunjukkan domain.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { k: "Risk Survey", cls: "bg-blue-600/10 border-blue-600/15 text-blue-700 dark:text-blue-300" },
                  { k: "Underwriting Story", cls: "bg-violet-600/10 border-violet-600/15 text-violet-700 dark:text-violet-300" },
                  { k: "Claims Checklist", cls: "bg-rose-600/10 border-rose-600/15 text-rose-700 dark:text-rose-300" },
                  { k: "Wording Review", cls: "bg-emerald-600/10 border-emerald-600/15 text-emerald-700 dark:text-emerald-300" },
                  { k: "Benchmark Premium", cls: "bg-amber-500/10 border-amber-500/15 text-amber-700 dark:text-amber-300" },
                  { k: "SLA Monitoring", cls: "bg-violet-600/10 border-violet-600/15 text-violet-700 dark:text-violet-300" },
                ].map((s) => (
                  <div key={s.k} className="rounded-[22px] border bg-muted/5 p-5">
                    <Badge className={`rounded-full ${s.cls}`} variant="outline">
                      {s.k}
                    </Badge>
                    <div className="mt-3 text-sm text-muted-foreground">
                      Fokus pada output yang bisa diukur (dokumen, milestone, dan hasil negosiasi).
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    name: "Nama A",
                    role: "Risk Advisor",
                    skills: [
                      { t: "Risk Survey", cls: "bg-blue-600/10 border-blue-600/15 text-blue-700 dark:text-blue-300" },
                      { t: "Analytics", cls: "bg-amber-500/10 border-amber-500/15 text-amber-700 dark:text-amber-300" },
                      { t: "Compliance", cls: "bg-emerald-600/10 border-emerald-600/15 text-emerald-700 dark:text-emerald-300" },
                    ],
                  },
                  {
                    name: "Nama B",
                    role: "Placement Specialist",
                    skills: [
                      { t: "Placement", cls: "bg-violet-600/10 border-violet-600/15 text-violet-700 dark:text-violet-300" },
                      { t: "Analytics", cls: "bg-amber-500/10 border-amber-500/15 text-amber-700 dark:text-amber-300" },
                      { t: "Wording Review", cls: "bg-emerald-600/10 border-emerald-600/15 text-emerald-700 dark:text-emerald-300" },
                    ],
                  },
                  {
                    name: "Nama C",
                    role: "Claims Specialist",
                    skills: [
                      { t: "Claims", cls: "bg-rose-600/10 border-rose-600/15 text-rose-700 dark:text-rose-300" },
                      { t: "Compliance", cls: "bg-emerald-600/10 border-emerald-600/15 text-emerald-700 dark:text-emerald-300" },
                      { t: "SLA Monitoring", cls: "bg-violet-600/10 border-violet-600/15 text-violet-700 dark:text-violet-300" },
                    ],
                  },
                  {
                    name: "Nama D",
                    role: "Underwriting Support",
                    skills: [
                      { t: "Wording Review", cls: "bg-emerald-600/10 border-emerald-600/15 text-emerald-700 dark:text-emerald-300" },
                      { t: "Placement", cls: "bg-violet-600/10 border-violet-600/15 text-violet-700 dark:text-violet-300" },
                      { t: "Risk Survey", cls: "bg-blue-600/10 border-blue-600/15 text-blue-700 dark:text-blue-300" },
                    ],
                  },
                ].map((p) => (
                  <div
                    key={p.name}
                    className="group rounded-[28px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div className="flex items-start gap-4">
                      <div className="relative h-14 w-14 overflow-hidden rounded-2xl border bg-muted">
                        <Image src="/placeholder-user.jpg" alt={p.name} fill sizes="56px" className="object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-foreground">{p.name}</div>
                        <div className="text-sm text-primary">{p.role}</div>
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.skills.map((s) => (
                        <Badge key={s.t} className={`rounded-full ${s.cls}`} variant="outline">
                          {s.t}
                        </Badge>
                      ))}
                    </div>
                    <div className="mt-4 text-sm text-muted-foreground">
                      Profil ini menggunakan data placeholder untuk desain. Sesuaikan nama dan peran sesuai struktur tim.
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[28px] border bg-muted/15 p-7 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">NEXT</div>
                    <div className="mt-1 font-display text-2xl font-semibold text-foreground">
                      Butuh mapping skill untuk tim Anda?
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Kirim konteks industri dan jenis aset/proyek. Kami susun daftar data dan langkah berikutnya.
                    </div>
                  </div>
                  <Button asChild variant="gradient" size="lg" className="h-11 px-6">
                    <Link href="/konsultasi">
                      Konsultasi Gratis
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
