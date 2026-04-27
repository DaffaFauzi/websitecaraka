import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Building2, ShieldCheck, Sparkles, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil PT Caraka Mulia sebagai pialang asuransi dan konsultan manajemen risiko: visi, misi, nilai, dan komitmen layanan.",
  alternates: { canonical: "/tentang-kami" },
  openGraph: {
    title: "Tentang Kami",
    description:
      "Profil PT Caraka Mulia sebagai pialang asuransi dan konsultan manajemen risiko: visi, misi, nilai, dan komitmen layanan.",
    url: "/tentang-kami",
  },
}

export default function TentangKamiPage() {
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
                  Profil singkat perusahaan
                </div>
                <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">
                  Tentang Caraka
                </h1>
                <p className="mt-4 max-w-2xl text-sm md:text-base text-white/75 text-pretty">
                  Kami membantu organisasi membangun program asuransi yang transparan, dapat dipertanggungjawabkan, dan
                  siap diuji saat klaim.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/12 bg-white/10 p-6 backdrop-blur-xl">
                <div className="text-xs font-medium tracking-wide text-white/70">QUICK LINKS</div>
                <div className="mt-4 grid gap-2">
                  {[
                    { href: "/profil/sejarah", label: "Sejarah" },
                    { href: "/profil/visi-misi", label: "Visi & Misi" },
                    { href: "/profil/legalitas", label: "Legalitas" },
                    { href: "/profil/pengurus", label: "Pengurus" },
                  ].map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-sm transition-all duration-300 hover:bg-white/15"
                    >
                      <span className="font-semibold">{l.label}</span>
                      <ArrowRight className="h-4 w-4 text-white/85 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-background">
        <div className="container-premium">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="rounded-[30px] border bg-muted/10 p-8 shadow-sm">
              <div className="text-xs font-medium tracking-wide text-muted-foreground">POSITIONING</div>
              <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">Pendampingan end-to-end</div>
              <div className="mt-3 text-sm text-muted-foreground">
                Fokus kami ada pada hasil: struktur coverage yang tepat, wording yang jelas, dan proses klaim yang tidak
                memakan waktu stakeholder.
              </div>
              <div className="mt-7 grid gap-3">
                {[
                  {
                    icon: Target,
                    title: "Keputusan lebih cepat",
                    body: "Ringkasan opsi + trade-off agar approval tidak berulang.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Kualitas polis",
                    body: "Cek klausula kritikal dan risk acceptance yang bisa ditelusuri.",
                  },
                  {
                    icon: Building2,
                    title: "Siap audit",
                    body: "Dokumentasi keputusan, market response, dan rute komunikasi.",
                  },
                ].map((i) => (
                  <div key={i.title} className="rounded-[22px] border bg-background/70 px-5 py-4 shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(59,130,246,0.16),rgba(239,68,68,0.10))] ring-1 ring-border/60">
                        <i.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{i.title}</div>
                        <div className="mt-1 text-sm text-muted-foreground">{i.body}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6">
              <Card className="rounded-[30px] border bg-background/70 shadow-sm backdrop-blur-sm overflow-hidden">
                <CardContent className="p-8">
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">PRINSIP</div>
                  <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
                    Tiga pilar kerja Caraka
                  </div>
                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {[
                      {
                        title: "Transparan",
                        body: "Opsi & konsekuensi dijelaskan, bukan sekadar rekomendasi.",
                      },
                      {
                        title: "Terukur",
                        body: "Coverage & limit disusun sesuai exposure dan kebutuhan bisnis.",
                      },
                      {
                        title: "Tertib",
                        body: "Dokumen dan milestone klaim tersusun agar minim friksi.",
                      },
                    ].map((p) => (
                      <div key={p.title} className="rounded-[24px] border bg-muted/10 p-6">
                        <div className="font-semibold text-foreground">{p.title}</div>
                        <div className="mt-2 text-sm text-muted-foreground">{p.body}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Link
                  href="/asuransi/jenis"
                  className="group rounded-[30px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">NEXT</div>
                  <div className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground">Produk Asuransi</div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Jelajahi domain proteksi yang sering dipakai untuk proyek dan operasi.
                  </div>
                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-foreground">
                    Lihat daftar
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </Link>

                <div className="rounded-[30px] border bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(239,68,68,0.06))] p-7 shadow-sm">
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">CTA</div>
                  <div className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground">Bicara dengan tim</div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Kirim konteks singkat kebutuhan Anda. Kami follow up dengan checklist data.
                  </div>
                  <div className="mt-5">
                    <Button asChild variant="gradient" className="h-11 px-6">
                      <Link href="/kontak">
                        Ke Halaman Kontak
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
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
