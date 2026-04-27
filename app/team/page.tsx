import type { Metadata } from "next"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Linkedin, Mail, Users } from "lucide-react"

export const metadata: Metadata = {
  title: "Team",
  description: "Team PT Caraka Mulia: kolaborasi lintas fungsi untuk penempatan asuransi, risk advisory, dan klaim.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Team",
    description: "Team PT Caraka Mulia: kolaborasi lintas fungsi untuk penempatan asuransi, risk advisory, dan klaim.",
    url: "/team",
  },
}

const people = [
  {
    name: "Nama A",
    role: "Account Lead",
    img: "/placeholder-user.jpg",
    summary: "Koordinasi kebutuhan program proteksi & komunikasi satu pintu.",
    socials: { linkedin: "#", email: "info@ptcarakamulia.co.id" },
  },
  {
    name: "Nama B",
    role: "Risk Advisor",
    img: "/placeholder-user.jpg",
    summary: "Risk survey, rekomendasi kontrol, dan dokumentasi underwriting story.",
    socials: { linkedin: "#", email: "info@ptcarakamulia.co.id" },
  },
  {
    name: "Nama C",
    role: "Placement Specialist",
    img: "/placeholder-user.jpg",
    summary: "Negosiasi penutupan, struktur program, dan monitoring polis.",
    socials: { linkedin: "#", email: "info@ptcarakamulia.co.id" },
  },
  {
    name: "Nama D",
    role: "Claims Specialist",
    img: "/placeholder-user.jpg",
    summary: "Pendampingan klaim end-to-end dengan milestone dan checklist dokumen.",
    socials: { linkedin: "#", email: "info@ptcarakamulia.co.id" },
  },
  {
    name: "Nama E",
    role: "Underwriting Support",
    img: "/placeholder-user.jpg",
    summary: "Menyiapkan slip, data underwriting, dan compliance dokumen.",
    socials: { linkedin: "#", email: "info@ptcarakamulia.co.id" },
  },
]

export default function TeamPage() {
  return (
    <div className="bg-background">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(59,130,246,0.14),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(239,68,68,0.10),transparent_60%)]" />
        <div className="container-premium pt-16 md:pt-20 pb-14">
          <div className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
                <Users className="h-3.5 w-3.5 text-primary" />
                Kolaborasi lintas fungsi
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Team
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Struktur kerja kami dirancang seperti tim fintech: cepat, transparan, dan punya ownership yang jelas per
                proses.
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
                <Link href="/tenaga-ahli">Lihat Tenaga Ahli</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="flex items-center justify-between gap-6">
            <div>
              <div className="text-xs font-medium tracking-wide text-muted-foreground">ROSTER</div>
              <div className="mt-1 font-display text-2xl font-semibold text-foreground">Orang yang mengawal proses</div>
            </div>
            <Badge variant="secondary" className="rounded-full">
              Hover untuk sosial
            </Badge>
          </div>

          <div className="mt-8 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="min-w-[980px] grid grid-cols-5 gap-4">
              {people.map((p) => (
                <div
                  key={p.name}
                  className="group relative overflow-hidden rounded-[26px] border bg-background/70 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_70%_20%,rgba(59,130,246,0.14),transparent_60%)]" />
                  <div className="relative">
                    <div className="relative h-36 w-full overflow-hidden rounded-2xl ring-1 ring-border bg-muted">
                      <Image src={p.img || "/placeholder.svg"} alt={p.name} fill sizes="220px" className="object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
                    </div>
                    <div className="mt-4">
                      <div className="font-semibold text-foreground">{p.name}</div>
                      <div className="text-sm text-primary">{p.role}</div>
                      <div className="mt-2 text-xs text-muted-foreground text-pretty">{p.summary}</div>
                    </div>

                    <div className="mt-4 h-px w-full bg-border/70" />

                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-xs text-muted-foreground">Contact</div>
                      <div className="flex items-center gap-2 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <a
                          href={p.socials.linkedin}
                          aria-label={`LinkedIn ${p.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border bg-muted/10 text-muted-foreground transition-all hover:text-primary hover:bg-muted/30 hover:scale-[1.05]"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                        <a
                          href={`mailto:${p.socials.email}`}
                          aria-label={`Email ${p.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border bg-muted/10 text-muted-foreground transition-all hover:text-primary hover:bg-muted/30 hover:scale-[1.05]"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { title: "Placement", body: "Struktur program, wording, negosiasi market, hingga renewal." },
              { title: "Risk Advisory", body: "Risk mapping, survey, rekomendasi kontrol untuk underwriting readiness." },
              { title: "Claims", body: "Checklist dokumen, timeline, komunikasi, dan negosiasi settlement." },
            ].map((item) => (
              <div key={item.title} className="rounded-[22px] border bg-muted/10 p-6 shadow-sm">
                <div className="font-semibold text-foreground">{item.title}</div>
                <div className="mt-2 text-sm text-muted-foreground text-pretty">{item.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

