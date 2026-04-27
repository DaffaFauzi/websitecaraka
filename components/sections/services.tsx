"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { CheckCircle2, ClipboardCheck, FileSearch, Handshake, ShieldCheck, SlidersHorizontal } from "lucide-react"

function useCountUp(enabled: boolean, end: number, durationMs = 900) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!enabled) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(end * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [enabled, end, durationMs])

  return value
}

export default function Services() {
  const { ref: valueRef, isVisible: valueVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })
  const { ref: whyRef, isVisible: whyVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })
  const { ref: partnerRef, isVisible: partnerVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 })

  const advantages = useMemo(
    () => [
      {
        icon: <FileSearch className="w-6 h-6 text-primary" />,
        title: "Risk Advisory",
        description: "Risk mapping, survey, dan rekomendasi kontrol untuk meningkatkan kualitas proteksi.",
      },
      {
        icon: <Handshake className="w-6 h-6 text-primary" />,
        title: "Klaim Assistance",
        description: "Pendampingan klaim end-to-end dengan dokumentasi rapi dan update progres transparan.",
      },
      {
        icon: <SlidersHorizontal className="w-6 h-6 text-primary" />,
        title: "Customized Insurance",
        description: "Desain program sesuai industri, kontrak, dan appetite risiko agar coverage tepat sasaran.",
      },
      {
        icon: <ClipboardCheck className="w-6 h-6 text-primary" />,
        title: "Monitoring Polis",
        description: "Monitoring renewal, endorsement, dan compliance agar proteksi selalu up-to-date.",
      },
    ],
    [],
  )

  const differentiators = useMemo(
    () => [
      "Wording polis lebih jelas: meminimalkan interpretasi saat klaim",
      "Proses terukur: checklist dokumen, timeline, dan milestone",
      "Negosiasi berbasis data: benchmark market & underwriting story",
      "Satu pintu komunikasi: update progress yang rapi dan cepat",
    ],
    [],
  )

  const logos = useMemo(
    () => ["Partner A", "Partner B", "Partner C", "Partner D", "Partner E", "Partner F", "Partner G", "Partner H"],
    [],
  )

  const clientCount = useCountUp(statsVisible, 5000, 1100)
  const partnerCount = useCountUp(statsVisible, 50, 1000)
  const yearsCount = useCountUp(statsVisible, 20, 1000)
  const protectionCount = useCountUp(statsVisible, 100, 1200)

  return (
    <>
      <section id="layanan" className="bg-background section-y scroll-mt-28">
        <div className="container-premium">
          <div
            ref={valueRef}
            className={`text-center mb-14 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              valueVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
              Keunggulan Caraka
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              Kombinasi corporate clean + fintech bold: rapi, modern, dan fokus pada proses yang bisa diaudit.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => (
              <Card
                key={item.title}
                className={cn(
                  "group border-border/70 bg-background/70 backdrop-blur-sm interactive-card hover-glow",
                  valueVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
                )}
                style={{ transitionDelay: valueVisible ? `${index * 90}ms` : "0ms" }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-4">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_30%_25%,rgba(59,130,246,0.24),transparent_58%)] ring-1 ring-border/60 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                      <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.14),rgba(239,68,68,0.10))] opacity-0 transition-opacity duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100" />
                      <div className="relative text-primary transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[-4deg] group-hover:scale-[1.10]">
                        {item.icon}
                      </div>
                    </div>
                    <CardTitle className="font-display text-lg leading-snug">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-pretty">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/20 section-y">
        <div className="container-premium">
          <div
            ref={whyRef}
            className={`grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              whyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border bg-background shadow-sm">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/modern-office-building-background.jpg"
                    alt="Tim Caraka"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                </div>
              </div>
              <div className="absolute -left-3 bottom-6 rounded-2xl border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-lg">
                <div className="flex items-center gap-2 text-white">
                  <span className="h-2 w-2 rounded-full bg-brand-accent" />
                  <div className="text-sm font-semibold">Proses klaim lebih rapi</div>
                </div>
                <div className="mt-1 text-xs text-white/75">Checklist dokumen + timeline + follow-up</div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
                Why choose us
              </h2>
              <p className="mt-4 text-muted-foreground text-pretty">
                Fokus kami bukan hanya “menutup polis”, tetapi memastikan proteksi bisa bekerja saat dibutuhkan.
              </p>

              <div className="mt-6 grid gap-3">
                {differentiators.map((text) => (
                  <div key={text} className="flex items-start gap-3 rounded-2xl border bg-background px-4 py-3 shadow-sm">
                    <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(239,68,68,0.18),rgba(59,130,246,0.18))] text-white ring-1 ring-border/60">
                      <CheckCircle2 className="h-4 w-4 text-brand-accent" />
                    </span>
                    <div className="text-sm text-foreground/90">{text}</div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(239,68,68,0.06))] p-4 elev-1">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">HIGHLIGHT</div>
                <div className="mt-1 text-sm font-semibold text-foreground">
                  Timeline klaim lebih terkontrol dengan checklist dokumen + milestone yang jelas.
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                  <Link href="/#kontak">Konsultasi Gratis</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-11 px-6">
                  <Link href="/produk-asuransi">Lihat Produk</Link>
                </Button>
                <Button asChild size="lg" variant="ghost" className="h-11 px-2 text-primary">
                  <Link href="/#produk">Bandingkan layanan</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={statsRef} className="section-y">
        <div className="container-premium">
          <div className="relative overflow-hidden rounded-[28px] border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.86),rgba(30,58,138,0.78),rgba(88,28,135,0.55))] px-6 py-14 text-white shadow-2xl">
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.42),transparent_62%)] blur-3xl" />
            <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.28),transparent_62%)] blur-3xl" />
            <div className="pointer-events-none absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_50%_110%,rgba(255,255,255,0.10),transparent_60%)]" />

            <div
              className={`transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="text-center">
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                  Social proof yang kuat
                </h2>
                <p className="mt-3 text-sm md:text-base text-white/75">
                  Angka-angka ini menggambarkan eksekusi, skala, dan konsistensi layanan kami.
                </p>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-white/12 bg-white/10 p-5 backdrop-blur-xl shadow-lg transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/12 hover:scale-[1.02]">
                  <div className="font-display text-3xl font-semibold">{clientCount}+</div>
                  <div className="mt-1 text-sm text-white/70">Klien</div>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/10 p-5 backdrop-blur-xl shadow-lg transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/12 hover:scale-[1.02]">
                  <div className="font-display text-3xl font-semibold">{protectionCount}M+</div>
                  <div className="mt-1 text-sm text-white/70">Nilai proteksi</div>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/10 p-5 backdrop-blur-xl shadow-lg transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/12 hover:scale-[1.02]">
                  <div className="font-display text-3xl font-semibold">{partnerCount}+</div>
                  <div className="mt-1 text-sm text-white/70">Partner</div>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/10 p-5 backdrop-blur-xl shadow-lg transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/12 hover:scale-[1.02]">
                  <div className="font-display text-3xl font-semibold">{yearsCount}+</div>
                  <div className="mt-1 text-sm text-white/70">Tahun pengalaman</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={partnerRef} className="bg-background section-y" id="partner">
        <div className="container-premium">
          <div
            className={`text-center mb-12 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              partnerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
              Partner asuransi & perusahaan
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              Logo ditampilkan sebagai placeholder. Saat siap, tinggal ganti dengan logo partner resmi.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {logos.slice(0, 6).map((label) => (
              <div
                key={label}
                className="flex items-center justify-center rounded-2xl border bg-muted/10 px-5 py-7 interactive-card hover-glow"
              >
                <Image
                  src="/placeholder-logo.svg"
                  alt={`Logo partner ${label}`}
                  width={120}
                  height={36}
                  className="h-8 w-auto opacity-70 grayscale transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-100 hover:grayscale-0 hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border bg-muted/10">
            <div className="flex items-center gap-4 px-5 py-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Dipercaya oleh perusahaan & partner asuransi
              </div>
              <div className="hidden sm:block h-px flex-1 bg-border" />
            </div>
            <div className="relative overflow-hidden">
              <div className="flex gap-6 px-6 pb-6">
                <div className="marquee gap-6" style={{ ["--marquee-duration" as never]: "46s" }}>
                  {[...logos, ...logos].map((label, index) => (
                    <div
                      key={`${label}-${index}`}
                      className="group flex items-center justify-center rounded-2xl border bg-background px-6 py-5 interactive-card hover-glow"
                    >
                      <Image
                        src="/placeholder-logo.svg"
                        alt={`Logo partner ${label}`}
                        width={120}
                        height={36}
                        className="h-7 w-auto opacity-60 grayscale transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-[1.03]"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <Button asChild variant="outline" size="lg" className="h-11 px-6">
              <Link href="/berita">Baca Artikel</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
