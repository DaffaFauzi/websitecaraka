"use client"

import Link from "next/link"
import { ArrowRight, ClipboardList, FileCheck2, Headphones, ShieldCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const steps = [
  {
    title: "Notifikasi awal",
    desc: "Laporkan kejadian secepatnya agar tidak melewati batas waktu polis.",
    icon: ClipboardList,
    outputs: ["Nomor laporan", "Timeline awal", "PIC klaim"],
  },
  {
    title: "Checklist dokumen",
    desc: "Susun dokumen pendukung sesuai jenis klaim (property, cargo, kendaraan, dsb).",
    icon: FileCheck2,
    outputs: ["Daftar dokumen", "Gap list", "Due date"],
  },
  {
    title: "Survey & adjuster",
    desc: "Koordinasi survey, klarifikasi kronologi, dan penetapan scope kerugian.",
    icon: ShieldCheck,
    outputs: ["BA survey", "Estimasi", "Tindak lanjut"],
  },
  {
    title: "Negosiasi & settlement",
    desc: "Validasi perhitungan, respon query, hingga penyelesaian klaim.",
    icon: Headphones,
    outputs: ["Dokumen final", "Settlement note", "Pembayaran"],
  },
]

export default function KlaimClient() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.22 })
  const { ref: flowRef, isVisible: flowVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.12 })
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.12 })

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(59,130,246,0.12),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(239,68,68,0.10),transparent_60%)]" />
        <div className="container-premium pt-16 md:pt-20 pb-14">
          <div
            ref={heroRef}
            className={`grid gap-10 lg:grid-cols-[1fr_420px] lg:items-end transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                Flow UX klaim
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Klaim
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Klaim bukan proses “misterius”. Di Caraka, setiap milestone punya checklist dan output yang terukur.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild variant="gradient" size="lg" className="h-11 px-6">
                  <Link href="/konsultasi">
                    Konsultasi Klaim
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-11 px-6">
                  <Link href="/pustaka-klausa">Pustaka Klausa</Link>
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[28px] border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.86),rgba(30,58,138,0.76),rgba(239,68,68,0.45))] p-7 text-white shadow-2xl">
              <div className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.24),transparent_60%)] blur-3xl" />
              <div className="pointer-events-none absolute -left-24 -bottom-24 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.18),transparent_60%)] blur-3xl" />

              <div className="text-xs font-medium tracking-wide text-white/70">SLA</div>
              <div className="mt-2 font-display text-2xl font-semibold tracking-tight">Milestone & komunikasi</div>
              <div className="mt-2 text-sm text-white/75">
                Update milestone dilakukan berbasis dokumen dan progres survey/adjuster.
              </div>
              <div className="mt-6 grid gap-3">
                {["Timeline jelas", "Checklist dokumen", "Negosiasi terukur"].map((x) => (
                  <div key={x} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <div className="text-sm font-medium text-white">{x}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-start">
            <div ref={flowRef} className="space-y-4">
              {steps.map((s, idx) => {
                const Icon = s.icon
                return (
                  <div
                    key={s.title}
                    className={`group rounded-[28px] border bg-background/70 p-7 backdrop-blur-sm interactive-card hover-glow ${
                      flowVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                    }`}
                    style={{
                      transitionDelay: flowVisible ? `${idx * 90}ms` : "0ms",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.12),rgba(239,68,68,0.08))] ring-1 ring-border/60 transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
                          <Icon className="h-5 w-5 text-primary transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[-6deg]" />
                        </div>
                        <div>
                          <div className="text-xs font-medium tracking-wide text-muted-foreground">STEP {idx + 1}</div>
                          <div className="mt-1 font-display text-2xl font-semibold text-foreground">{s.title}</div>
                        </div>
                      </div>
                      <Badge className="rounded-full" variant="secondary">
                        Output
                      </Badge>
                    </div>
                    <p className="mt-4 text-sm md:text-base text-muted-foreground text-pretty">{s.desc}</p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      {s.outputs.map((o) => (
                        <div key={o} className="rounded-2xl border bg-muted/10 px-4 py-3">
                          <div className="text-xs font-medium tracking-wide text-muted-foreground">HASIL</div>
                          <div className="mt-1 text-sm text-foreground/90">{o}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            <aside className="lg:sticky lg:top-28 h-fit">
              <div
                ref={ctaRef}
                className={`sticky top-20 lg:static rounded-[28px] border bg-muted/15 p-7 ${
                  ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                } transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">CTA STICKY</div>
                    <div className="mt-2 font-display text-2xl font-semibold text-foreground text-balance">
                      Siapkan dokumen klaim dengan checklist
                    </div>
                  </div>
                  <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl border bg-background transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-[-5deg] hover:scale-[1.04]">
                    <FileCheck2 className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Kirim detail kejadian dan jenis polis, kami bantu menyusun checklist dan timeline koordinasi.
                </p>
                <div className="mt-6 grid gap-3">
                  <Button asChild variant="gradient" className="h-11">
                    <Link href="/konsultasi">
                      Konsultasi Klaim
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11">
                    <Link href="/kontak">Kontak Tim</Link>
                  </Button>
                </div>
                <div className="mt-6 rounded-2xl border bg-background p-4">
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">TIPS</div>
                  <div className="mt-2 text-sm text-foreground/90">
                    Jangan tunggu dokumen lengkap untuk notifikasi awal. Laporkan dulu, susul dokumen bertahap.
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
