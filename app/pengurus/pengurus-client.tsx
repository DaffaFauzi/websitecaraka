"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, BriefcaseBusiness, Mail, ShieldCheck } from "lucide-react"

type Leader = {
  name: string
  role: string
  image: string
  bio: string
  focus: string[]
  email: string
}

export default function PengurusClient() {
  const leaders: Leader[] = useMemo(
    () => [
      {
        name: "Nama Pengurus A",
        role: "Direktur Utama",
        image: "/placeholder-user.jpg",
        bio: "Memimpin strategi layanan dan memastikan kualitas eksekusi penempatan asuransi serta pendampingan klaim berjalan konsisten.",
        focus: ["Governance", "Client Strategy", "Quality Control"],
        email: "info@ptcarakamulia.co.id",
      },
      {
        name: "Nama Pengurus B",
        role: "Direktur Operasional",
        image: "/placeholder-user.jpg",
        bio: "Mengawal proses end-to-end: underwriting story, timeline penutupan, hingga monitoring renewal dan endorsement.",
        focus: ["Operations", "Process SLA", "Monitoring"],
        email: "info@ptcarakamulia.co.id",
      },
      {
        name: "Nama Pengurus C",
        role: "Kepala Klaim",
        image: "/placeholder-user.jpg",
        bio: "Membangun sistem klaim berbasis checklist dokumen dan milestone sehingga proses lebih cepat dan transparan.",
        focus: ["Claims", "Documentation", "Settlement"],
        email: "info@ptcarakamulia.co.id",
      },
      {
        name: "Nama Pengurus D",
        role: "Kepala Risk Advisory",
        image: "/placeholder-user.jpg",
        bio: "Memimpin risk survey dan rekomendasi kontrol untuk meningkatkan readiness serta kualitas underwriting.",
        focus: ["Risk Survey", "Advisory", "Benchmark"],
        email: "info@ptcarakamulia.co.id",
      },
    ],
    [],
  )

  const [active, setActive] = useState<Leader | null>(null)

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="rounded-[28px] border bg-muted/15 p-7 md:p-10 shadow-sm">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  Struktur organisasi
                </div>
                <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                  Pengurus
                </h1>
                <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                  Klik setiap profil untuk membuka modal detail: fokus kerja, area tanggung jawab, dan jalur komunikasi.
                </p>
                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                    <Link href="/konsultasi">
                      Konsultasi Gratis
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="h-11 px-6">
                    <Link href="/pemegang-saham">Lihat Pemegang Saham</Link>
                  </Button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { k: "Prinsip", v: "Accountable" },
                  { k: "Update", v: "Milestone-based" },
                  { k: "Dokumen", v: "Checklist rapi" },
                  { k: "SLA", v: "Terukur" },
                ].map((item) => (
                  <div key={item.k} className="rounded-2xl border bg-background p-5 shadow-sm">
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">{item.k}</div>
                    <div className="mt-1 font-display text-xl font-semibold text-foreground">{item.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="grid gap-4">
                {leaders.map((leader) => (
                  <Dialog key={leader.name} open={active?.name === leader.name} onOpenChange={(o) => setActive(o ? leader : null)}>
                    <DialogTrigger asChild>
                      <button type="button" className="text-left">
                        <Card className="group border-border/70 bg-background/70 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                          <CardContent className="p-7">
                            <div className="flex items-start gap-5">
                              <div className="relative h-16 w-16 overflow-hidden rounded-2xl ring-1 ring-border bg-muted flex-shrink-0">
                                <Image src={leader.image || "/placeholder.svg"} alt={leader.name} fill sizes="64px" className="object-cover" />
                              </div>
                              <div className="flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                  <div>
                                    <div className="font-display text-xl font-semibold text-foreground">{leader.name}</div>
                                    <div className="mt-1 text-sm text-primary font-medium">{leader.role}</div>
                                  </div>
                                  <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground transition-all group-hover:bg-muted/40">
                                    <BriefcaseBusiness className="h-3.5 w-3.5 text-primary" />
                                    Detail
                                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                                  </div>
                                </div>
                                <p className="mt-3 text-sm text-muted-foreground text-pretty">{leader.bio}</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {leader.focus.slice(0, 3).map((f) => (
                                    <Badge key={f} variant="secondary" className="rounded-full">
                                      {f}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </button>
                    </DialogTrigger>

                    <DialogContent className="max-w-[860px]">
                      <DialogHeader>
                        <DialogTitle className="font-display">{leader.name}</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-start">
                        <div className="rounded-2xl border bg-muted/10 p-5">
                          <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-2xl ring-1 ring-border bg-muted">
                            <Image src={leader.image || "/placeholder.svg"} alt={leader.name} fill sizes="160px" className="object-cover" />
                          </div>
                          <div className="mt-4 text-sm font-semibold text-foreground">{leader.role}</div>
                          <div className="mt-1 text-xs text-muted-foreground">PT Caraka Mulia</div>
                          <div className="mt-4">
                            <Button asChild variant="outline" size="sm" className="h-9 w-full">
                              <a href={`mailto:${leader.email}`}>
                                <Mail className="h-4 w-4" />
                                Email
                              </a>
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-5">
                          <div className="rounded-2xl border bg-background p-6">
                            <div className="text-xs font-medium tracking-wide text-muted-foreground">RINGKASAN</div>
                            <div className="mt-2 text-sm text-foreground/90 text-pretty">{leader.bio}</div>
                          </div>
                          <div className="rounded-2xl border bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(239,68,68,0.06))] p-6">
                            <div className="text-xs font-medium tracking-wide text-muted-foreground">FOCUS AREA</div>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {leader.focus.map((f) => (
                                <Badge key={f} variant="outline" className="rounded-full">
                                  {f}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="rounded-2xl border bg-muted/10 p-6">
                            <div className="text-xs font-medium tracking-wide text-muted-foreground">NEXT STEP</div>
                            <div className="mt-2 text-sm text-foreground/90">
                              Ingin diskusi kebutuhan proteksi? Mulai dari konsultasi untuk menyusun opsi coverage & timeline.
                            </div>
                            <div className="mt-4 flex flex-col sm:flex-row gap-3">
                              <Button asChild variant="gradient" className="h-11 px-6">
                                <Link href="/konsultasi">
                                  Konsultasi Gratis
                                  <ArrowRight className="h-4 w-4" />
                                </Link>
                              </Button>
                              <Button asChild variant="outline" className="h-11 px-6">
                                <Link href="/klaim">Lihat Flow Klaim</Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-4">
                <div className="rounded-[26px] border bg-background p-7 shadow-sm">
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">KONTAK CEPAT</div>
                  <div className="mt-2 font-display text-2xl font-semibold text-foreground text-balance">Butuh respons cepat?</div>
                  <div className="mt-3 text-sm text-muted-foreground">
                    Tim pengurus memastikan jalur komunikasi jelas untuk penutupan asuransi dan proses klaim.
                  </div>
                  <div className="mt-6 grid gap-3">
                    <Button asChild variant="gradient" className="h-11">
                      <Link href="/kontak">
                        Hubungi Kami
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="h-11">
                      <Link href="/legalitas">Legalitas</Link>
                    </Button>
                  </div>
                </div>

                <div className="rounded-[26px] border bg-muted/15 p-7 shadow-sm">
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">CATATAN</div>
                  <div className="mt-2 text-sm text-foreground/90">
                    Profil di halaman ini bersifat placeholder untuk desain. Ganti nama, jabatan, dan ringkasan sesuai data resmi.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

