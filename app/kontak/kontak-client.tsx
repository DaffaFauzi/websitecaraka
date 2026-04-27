"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react"

const schema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  phone: z.string().min(8, "Nomor telepon terlalu pendek"),
  company: z.string().min(2, "Nama perusahaan minimal 2 karakter"),
  channel: z.enum(["Email", "Telepon", "WhatsApp"]),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
})

type FormValues = z.infer<typeof schema>

export default function KontakClient() {
  const channels = useMemo(() => ["Email", "Telepon", "WhatsApp"] as const, [])
  const [submitted, setSubmitted] = useState<null | { name: string; channel: FormValues["channel"] }>(null)

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      channel: "WhatsApp",
      message: "",
    },
    mode: "onTouched",
  })

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 450))
    setSubmitted({ name: values.name, channel: values.channel })
    form.reset()
  }

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="relative overflow-hidden rounded-[34px] border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.86),rgba(30,58,138,0.78),rgba(88,28,135,0.55))] p-8 md:p-10 text-white shadow-2xl">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.32),transparent_60%)] blur-3xl" />
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.24),transparent_60%)] blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.10),transparent_60%)] opacity-50" />

            <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-white/90" />
                  Kanal resmi + form enterprise
                </div>
                <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">
                  Kontak
                </h1>
                <p className="mt-4 max-w-2xl text-sm md:text-base text-white/75 text-pretty">
                  Untuk kebutuhan placement, risk advisory, atau klaim—sampaikan konteks bisnis Anda. Kami susun langkah
                  berikutnya dengan checklist yang rapi.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/12 bg-white/10 p-6 backdrop-blur-xl">
                <div className="text-xs font-medium tracking-wide text-white/70">RESPONS</div>
                <div className="mt-2 font-display text-2xl font-semibold tracking-tight">Follow up terstruktur</div>
                <div className="mt-2 text-sm text-white/75">
                  Biasanya 1×24 jam kerja untuk first response, tergantung kelengkapan data.
                </div>
                <div className="mt-6 grid gap-3">
                  <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/10 px-4 py-3">
                    <Clock className="mt-0.5 h-4 w-4 text-white/85" />
                    <div>
                      <div className="text-sm font-semibold">Jam kerja</div>
                      <div className="text-xs text-white/70">Senin–Jumat, 09:00–18:00 WIB</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/10 px-4 py-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-white/85" />
                    <div>
                      <div className="text-sm font-semibold">Kantor</div>
                      <div className="text-xs text-white/70">Jl. Jend. Sudirman, Jakarta</div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-11 px-6 bg-white/10 text-white border-white/18 hover:bg-white/15 hover:border-white/25"
                  >
                    <a href="mailto:info@ptcarakamulia.co.id">
                      Email
                      <Mail className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                    <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
                      WhatsApp
                      <MessageCircle className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <Card className="overflow-hidden rounded-[30px] border bg-background/70 backdrop-blur-sm shadow-sm">
              <CardContent className="p-0">
                <div className="grid gap-0 lg:grid-cols-[1fr_1fr]">
                  <div className="relative min-h-[360px] border-b lg:border-b-0 lg:border-r">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(59,130,246,0.14),transparent_60%)]" />
                    <div className="p-7 md:p-9">
                      <div className="text-xs font-medium tracking-wide text-muted-foreground">INFO</div>
                      <div className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">Kanal resmi</div>
                      <div className="mt-2 text-sm text-muted-foreground">
                        Gunakan kanal berikut untuk komunikasi operasional dan dokumen.
                      </div>

                      <div className="mt-7 grid gap-3">
                        <div className="rounded-[22px] border bg-muted/10 px-5 py-4">
                          <div className="flex items-center gap-3">
                            <Phone className="h-4 w-4 text-primary" />
                            <div className="text-sm font-semibold text-foreground">Telepon</div>
                          </div>
                          <div className="mt-2 text-sm text-muted-foreground">
                            <a href="tel:+622112345678" className="hover:text-primary transition-colors">
                              +62 21 1234 5678
                            </a>
                          </div>
                        </div>
                        <div className="rounded-[22px] border bg-muted/10 px-5 py-4">
                          <div className="flex items-center gap-3">
                            <Mail className="h-4 w-4 text-primary" />
                            <div className="text-sm font-semibold text-foreground">Email</div>
                          </div>
                          <div className="mt-2 text-sm text-muted-foreground">
                            <a href="mailto:info@ptcarakamulia.co.id" className="hover:text-primary transition-colors">
                              info@ptcarakamulia.co.id
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="mt-7 rounded-[24px] border bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(239,68,68,0.06))] p-6">
                        <div className="text-xs font-medium tracking-wide text-muted-foreground">SUGGESTED</div>
                        <div className="mt-2 text-sm font-semibold text-foreground">Butuh klaim?</div>
                        <div className="mt-1 text-sm text-muted-foreground">Buka flow klaim agar proses lebih jelas.</div>
                        <div className="mt-4">
                          <Button asChild variant="outline" className="h-11 px-6">
                            <Link href="/layanan/klaim">Lihat Proses Klaim</Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative min-h-[360px]">
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(2,6,23,0.12))]" />
                    <iframe
                      src="https://www.google.com/maps?q=Jl.%20Jend.%20Sudirman%2C%20Jakarta%2C%20Indonesia&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </CardContent>
            </Card>

            {submitted ? (
              <div className="rounded-[30px] border bg-background/80 shadow-sm backdrop-blur-sm overflow-hidden">
                <div className="p-7 md:p-9">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(34,197,94,0.18),rgba(59,130,246,0.10))] ring-1 ring-border/60">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-xs font-medium tracking-wide text-muted-foreground">SUKSES</div>
                      <div className="mt-1 font-display text-2xl font-semibold text-foreground">
                        Terima kasih, {submitted.name}
                      </div>
                      <div className="mt-2 text-sm text-muted-foreground">
                        Preferensi kanal: <span className="font-medium text-foreground">{submitted.channel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    <Button asChild variant="gradient" className="h-11">
                      <Link href="/asuransi/cara-beli">
                        Cara Beli
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" className="h-11" onClick={() => setSubmitted(null)}>
                      Kirim Lagi
                    </Button>
                  </div>
                </div>
                <div className="border-t bg-muted/10 px-7 py-5 md:px-9">
                  <div className="text-sm text-muted-foreground">
                    Form ini demo UI (tanpa pengiriman email). Integrasi endpoint dapat ditambahkan.
                  </div>
                </div>
              </div>
            ) : (
              <Card className="rounded-[30px] border bg-background/80 shadow-sm backdrop-blur-sm">
                <CardContent className="p-7 md:p-9">
                  <div className="text-xs font-medium tracking-wide text-muted-foreground">FORM</div>
                  <div className="mt-2 font-display text-2xl font-semibold text-foreground">Kirim pesan</div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Isi ringkas kebutuhan Anda. Tim kami follow up dengan checklist data.
                  </div>

                  <div className="mt-7">
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nama</FormLabel>
                                <FormControl>
                                  <Input placeholder="Nama lengkap" className="h-11 rounded-2xl" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="company"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Perusahaan</FormLabel>
                                <FormControl>
                                  <Input placeholder="Nama perusahaan" className="h-11 rounded-2xl" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <Input placeholder="nama@perusahaan.com" className="h-11 rounded-2xl" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Telepon</FormLabel>
                                <FormControl>
                                  <Input placeholder="+62..." className="h-11 rounded-2xl" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="channel"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Kanal pilihan</FormLabel>
                              <Select value={field.value} onValueChange={field.onChange}>
                                <FormControl>
                                  <SelectTrigger className="h-11 rounded-2xl">
                                    <SelectValue placeholder="Pilih kanal" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {channels.map((c) => (
                                    <SelectItem key={c} value={c}>
                                      {c}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormDescription>Channel yang paling nyaman untuk follow up.</FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Pesan</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Ringkas kebutuhan Anda (jenis aset/proyek, lokasi, timeline, dsb)."
                                  className="min-h-[140px] rounded-2xl"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button type="submit" variant="gradient" className="h-11" disabled={form.formState.isSubmitting}>
                          {form.formState.isSubmitting ? "Mengirim..." : "Kirim"}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </form>
                    </Form>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

