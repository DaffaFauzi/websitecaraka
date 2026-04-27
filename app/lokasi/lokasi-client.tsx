"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react"

type Branch = {
  id: string
  name: string
  address: string
  hours: string
  phone: string
  email: string
  mapQuery: string
}

export default function LokasiClient() {
  const branches: Branch[] = useMemo(
    () => [
      {
        id: "jakarta",
        name: "Kantor Pusat — Jakarta",
        address: "Jl. Jend. Sudirman, Jakarta, Indonesia",
        hours: "Senin–Jumat 09:00–18:00 WIB",
        phone: "+62 21 1234 5678",
        email: "info@ptcarakamulia.co.id",
        mapQuery: "Jl.%20Jend.%20Sudirman%2C%20Jakarta%2C%20Indonesia",
      },
      {
        id: "bandung",
        name: "Cabang — Bandung",
        address: "Jl. Asia Afrika, Bandung, Indonesia",
        hours: "Senin–Jumat 09:00–17:30 WIB",
        phone: "+62 22 1234 5678",
        email: "bandung@ptcarakamulia.co.id",
        mapQuery: "Jl.%20Asia%20Afrika%2C%20Bandung%2C%20Indonesia",
      },
      {
        id: "surabaya",
        name: "Cabang — Surabaya",
        address: "Jl. Basuki Rahmat, Surabaya, Indonesia",
        hours: "Senin–Jumat 09:00–17:30 WIB",
        phone: "+62 31 1234 5678",
        email: "surabaya@ptcarakamulia.co.id",
        mapQuery: "Jl.%20Basuki%20Rahmat%2C%20Surabaya%2C%20Indonesia",
      },
    ],
    [],
  )

  const [branchId, setBranchId] = useState(branches[0]!.id)
  const active = branches.find((b) => b.id === branchId) ?? branches[0]!

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="grid gap-10 lg:grid-cols-[460px_1fr] lg:items-start">
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Lokasi & Cabang
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Pilih cabang untuk melihat detail alamat, jam operasional, serta peta yang ditampilkan dengan radius premium.
              </p>

              <div className="mt-8">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">PILIH CABANG</div>
                <div className="mt-2">
                  <Select value={branchId} onValueChange={setBranchId}>
                    <SelectTrigger className="h-12 rounded-2xl">
                      <SelectValue placeholder="Pilih cabang" />
                    </SelectTrigger>
                    <SelectContent>
                      {branches.map((b) => (
                        <SelectItem key={b.id} value={b.id}>
                          {b.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                <div className="rounded-[22px] border bg-muted/10 p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm font-semibold text-foreground">{active.name}</div>
                      <div className="mt-1 text-sm text-muted-foreground">{active.address}</div>
                    </div>
                  </div>
                </div>
                <div className="rounded-[22px] border bg-muted/10 p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm font-semibold text-foreground">Jam operasional</div>
                      <div className="mt-1 text-sm text-muted-foreground">{active.hours}</div>
                    </div>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[22px] border bg-muted/10 p-5 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm font-semibold text-foreground">Telepon</div>
                        <a className="mt-1 block text-sm text-muted-foreground hover:text-primary" href={`tel:${active.phone}`}>
                          {active.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-[22px] border bg-muted/10 p-5 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm font-semibold text-foreground">Email</div>
                        <a className="mt-1 block text-sm text-muted-foreground hover:text-primary" href={`mailto:${active.email}`}>
                          {active.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" variant="gradient" className="h-11 px-6">
                  <Link href="/konsultasi">
                    Konsultasi Gratis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-11 px-6">
                  <Link href="/kontak">Kontak</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[28px] border bg-background shadow-sm overflow-hidden">
                <Card className="border-0 rounded-none">
                  <CardContent className="p-0">
                    <div className="relative h-[520px]">
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.14),transparent_60%),linear-gradient(180deg,transparent,rgba(2,6,23,0.10))]" />
                      <iframe
                        key={active.id}
                        src={`https://www.google.com/maps?q=${active.mapQuery}&output=embed`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                      <div className="pointer-events-none absolute left-6 top-6 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-lg">
                        <div className="text-xs font-medium tracking-wide text-white/70">CABANG AKTIF</div>
                        <div className="mt-1 text-sm font-semibold text-white">{active.name}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="mt-4 rounded-[22px] border bg-muted/10 p-6 shadow-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">CATATAN</div>
                <div className="mt-2 text-sm text-muted-foreground">
                  Data cabang di halaman ini bersifat placeholder untuk desain. Ganti alamat dan kontak sesuai data resmi.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

