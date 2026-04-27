import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Newspaper, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan PT Caraka Mulia mencakup konsultasi manajemen risiko, penempatan asuransi, negosiasi polis, dan pendampingan klaim.",
  alternates: { canonical: "/layanan" },
  openGraph: {
    title: "Layanan",
    description:
      "Layanan PT Caraka Mulia mencakup konsultasi manajemen risiko, penempatan asuransi, negosiasi polis, dan pendampingan klaim.",
    url: "/layanan",
  },
}

export default function LayananPage() {
  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="relative overflow-hidden rounded-[36px] border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.86),rgba(30,58,138,0.78),rgba(88,28,135,0.55))] p-8 md:p-10 text-white shadow-2xl">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.34),transparent_60%)] blur-3xl" />
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.22),transparent_60%)] blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.10),transparent_60%)] opacity-50" />

            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-white/90" />
                  Hub layanan
                </div>
                <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">
                  Layanan Caraka
                </h1>
                <p className="mt-4 max-w-2xl text-sm md:text-base text-white/75 text-pretty">
                  Kombinasi advisory, placement, dan klaim. Disusun sebagai workflow agar output mudah dipakai oleh
                  finance, legal, dan operasional.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/12 bg-white/10 p-6 backdrop-blur-xl">
                <div className="text-xs font-medium tracking-wide text-white/70">START HERE</div>
                <div className="mt-2 font-display text-2xl font-semibold tracking-tight">Konsultasi</div>
                <div className="mt-2 text-sm text-white/75">
                  Kirim konteks kebutuhan. Kami follow up dengan checklist data dan rencana langkah.
                </div>
                <div className="mt-5">
                  <Button asChild variant="gradient" className="h-11 px-6 w-full">
                    <Link href="/layanan/konsultasi">
                      Mulai Konsultasi
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-background">
        <div className="container-premium">
          <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-start">
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Klaim",
                  body: "Flow klaim jelas + milestone dokumen + CTA.",
                  href: "/layanan/klaim",
                },
                {
                  icon: BookOpen,
                  title: "Pustaka Klausa",
                  body: "Referensi klausula untuk kebutuhan stakeholder & risk review.",
                  href: "/layanan/pustaka",
                },
                {
                  icon: GraduationCap,
                  title: "Pelatihan",
                  body: "Calendar view + agenda untuk tim internal Anda.",
                  href: "/layanan/pelatihan",
                },
                {
                  icon: Newspaper,
                  title: "Berita",
                  body: "Artikel & update industri, dengan sidebar trending.",
                  href: "/layanan/berita",
                },
              ].map((c) => (
                <Link
                  key={c.title}
                  href={c.href}
                  className="group rounded-[30px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground">
                        <c.icon className="h-4 w-4 text-primary" />
                        LAYANAN
                      </div>
                      <div className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground">{c.title}</div>
                      <div className="mt-2 text-sm text-muted-foreground">{c.body}</div>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted/30 ring-1 ring-border/60 transition-all duration-300 group-hover:bg-muted/40 group-hover:scale-[1.03]">
                      <ArrowRight className="h-4 w-4 text-foreground" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <Card className="rounded-[30px] border bg-muted/10 shadow-sm">
              <CardContent className="p-7">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">WORKFLOW</div>
                <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
                  Output yang bisa dipakai
                </div>
                <div className="mt-3 text-sm text-muted-foreground">
                  Format kerja yang kami gunakan agar stakeholder tidak perlu “menebak” langkah berikutnya.
                </div>

                <div className="mt-6 rounded-[26px] border bg-background/70 px-5 py-2">
                  <Accordion type="single" collapsible>
                    {[
                      {
                        v: "a",
                        q: "Risk mapping → rekomendasi kontrol",
                        a: "Pemetaan sumber risiko, loss scenario, lalu rekomendasi kontrol yang bisa diukur dampaknya.",
                      },
                      {
                        v: "b",
                        q: "Placement → market approach & quotation",
                        a: "Susun strategi market, negosiasi coverage/wording, bandingkan quotation, lalu rekomendasi final.",
                      },
                      {
                        v: "c",
                        q: "Claims → checklist & milestone settlement",
                        a: "Checklist dokumen, timeline komunikasi, dan tracking milestone sampai settlement.",
                      },
                    ].map((item) => (
                      <AccordionItem key={item.v} value={item.v}>
                        <AccordionTrigger className="text-foreground">{item.q}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>

                <div className="mt-6 rounded-[26px] border bg-background/70 p-6 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(34,197,94,0.18),rgba(59,130,246,0.10))] ring-1 ring-border/60">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Siap mulai?</div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        Untuk percepatan, siapkan: profil aset/proyek, lokasi, nilai, timeline, dan loss history (jika ada).
                      </div>
                    </div>
                  </div>
                  <div className="mt-5">
                    <Button asChild variant="outline" className="h-11 px-6 w-full">
                      <Link href="/kontak">Kontak Resmi</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
