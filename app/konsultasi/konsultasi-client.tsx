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
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"

const schema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  phone: z.string().min(8, "Nomor telepon terlalu pendek"),
  company: z.string().min(2, "Nama perusahaan minimal 2 karakter"),
  topic: z.enum(["Placement", "Risk Advisory", "Claims", "Employee Benefit", "Lainnya"]),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
})

type FormValues = z.infer<typeof schema>

export default function KonsultasiClient() {
  const topics = useMemo(() => ["Placement", "Risk Advisory", "Claims", "Employee Benefit", "Lainnya"] as const, [])
  const [submitted, setSubmitted] = useState<null | { name: string; topic: FormValues["topic"] }>(null)

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      topic: "Placement",
      message: "",
    },
    mode: "onTouched",
  })

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 450))
    setSubmitted({ name: values.name, topic: values.topic })
    form.reset()
  }

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[1fr_520px] lg:items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Validasi + success state
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Konsultasi
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Kirim kebutuhan Anda, kami follow up dengan checklist data agar proses placement/claims lebih efisien.
              </p>

              <div className="mt-8 grid gap-4">
                {[
                  { title: "Placement", body: "Struktur program + negosiasi market." },
                  { title: "Risk Advisory", body: "Risk mapping, survey, rekomendasi kontrol." },
                  { title: "Claims", body: "Checklist dokumen, milestone, settlement." },
                ].map((i) => (
                  <div key={i.title} className="rounded-[24px] border bg-muted/10 p-6 shadow-sm">
                    <div className="font-semibold text-foreground">{i.title}</div>
                    <div className="mt-2 text-sm text-muted-foreground">{i.body}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[26px] border bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(239,68,68,0.06))] p-7 shadow-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">ALTERNATIF</div>
                <div className="mt-2 font-display text-2xl font-semibold text-foreground">Butuh respons cepat?</div>
                <div className="mt-2 text-sm text-muted-foreground">
                  Gunakan halaman Kontak untuk kanal komunikasi resmi.
                </div>
                <div className="mt-5">
                  <Button asChild variant="outline" className="h-11 px-6">
                    <Link href="/kontak">Ke Halaman Kontak</Link>
                  </Button>
                </div>
              </div>
            </div>

            <div>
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
                          Permintaan konsultasi untuk topik <span className="font-medium text-foreground">{submitted.topic}</span> sudah tercatat.
                        </div>
                      </div>
                    </div>
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      <Button asChild variant="gradient" className="h-11">
                        <Link href="/cara-beli">
                          Lihat Cara Beli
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
                      Catatan: form ini demo UI (tanpa pengiriman email). Integrasi endpoint bisa ditambahkan kapan saja.
                    </div>
                  </div>
                </div>
              ) : (
                <Card className="rounded-[30px] border bg-background/80 shadow-sm backdrop-blur-sm">
                  <CardContent className="p-7 md:p-9">
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">FORM</div>
                    <div className="mt-2 font-display text-2xl font-semibold text-foreground">Mulai konsultasi</div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Isi data inti. Tim kami akan menanyakan detail lanjutan sesuai kebutuhan.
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
                            name="topic"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Topik</FormLabel>
                                <Select value={field.value} onValueChange={field.onChange}>
                                  <FormControl>
                                    <SelectTrigger className="h-11 rounded-2xl">
                                      <SelectValue placeholder="Pilih topik" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {topics.map((t) => (
                                      <SelectItem key={t} value={t}>
                                        {t}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormDescription>Pilih konteks utama agar follow up lebih cepat.</FormDescription>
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

                          <Button
                            type="submit"
                            variant="gradient"
                            className="h-11"
                            disabled={form.formState.isSubmitting}
                          >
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
        </div>
      </section>
    </div>
  )
}

