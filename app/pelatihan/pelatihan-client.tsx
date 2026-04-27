"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { format } from "date-fns"
import { id } from "date-fns/locale"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { ArrowRight, CalendarDays, MapPin } from "lucide-react"

type EventItem = {
  title: string
  date: Date
  mode: "Online" | "Onsite"
  location?: string
  level: "Basic" | "Intermediate" | "Advanced"
}

export default function PelatihanClient() {
  const events: EventItem[] = useMemo(
    () => [
      {
        title: "Risk Fundamentals untuk Tim Operasional",
        date: new Date("2026-05-14"),
        mode: "Online",
        level: "Basic",
      },
      {
        title: "Engineering Insurance: CAR/EAR Deep Dive",
        date: new Date("2026-05-22"),
        mode: "Onsite",
        location: "Jakarta",
        level: "Intermediate",
      },
      {
        title: "Claims Playbook: Checklist & Milestone",
        date: new Date("2026-06-05"),
        mode: "Online",
        level: "Basic",
      },
      {
        title: "Underwriting Story untuk Program Skala Besar",
        date: new Date("2026-06-18"),
        mode: "Onsite",
        location: "Bandung",
        level: "Advanced",
      },
    ],
    [],
  )

  const [selected, setSelected] = useState<Date | undefined>(new Date("2026-05-14"))

  const sameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

  const eventsOnSelected = selected ? events.filter((e) => sameDay(e.date, selected)) : []
  const upcoming = [...events].sort((a, b) => a.date.getTime() - b.date.getTime())

  return (
    <div className="bg-background">
      <section className="section-y-tight">
        <div className="container-premium">
          <div className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border bg-muted/20 px-3 py-1 text-xs text-muted-foreground">
                <CalendarDays className="h-3.5 w-3.5 text-primary" />
                Calendar view
              </div>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground text-balance">
                Pelatihan
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
                Jadwal pelatihan dibuat seperti “event hub”: pilih tanggal di kalender, lihat event di panel detail.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild variant="gradient" size="lg" className="h-11 px-6">
                <Link href="/konsultasi">
                  Request Pelatihan
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 px-6">
                <Link href="/pustaka-klausa">Pustaka</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-premium">
          <div className="grid gap-6 lg:grid-cols-[420px_1fr] lg:items-start">
            <div className="rounded-[28px] border bg-background/70 p-6 shadow-sm backdrop-blur-sm">
              <Calendar
                mode="single"
                selected={selected}
                onSelect={setSelected}
                modifiers={{
                  hasEvent: (date) => events.some((e) => sameDay(e.date, date)),
                }}
                modifiersClassNames={{
                  hasEvent: "ring-2 ring-primary/25 rounded-md",
                }}
              />
              <div className="mt-4 rounded-2xl border bg-muted/10 p-4">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">TANGGAL</div>
                <div className="mt-1 text-sm text-foreground/90">
                  {selected ? format(selected, "EEEE, d MMMM yyyy", { locale: id }) : "Pilih tanggal"}
                </div>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="rounded-[28px] border bg-muted/15 p-7 shadow-sm">
                <div className="text-xs font-medium tracking-wide text-muted-foreground">EVENT DI TANGGAL</div>
                {eventsOnSelected.length ? (
                  <div className="mt-4 grid gap-4">
                    {eventsOnSelected.map((e) => (
                      <div key={e.title} className="rounded-[24px] border bg-background/80 p-6 shadow-sm backdrop-blur-sm">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="font-display text-xl font-semibold text-foreground">{e.title}</div>
                            <div className="mt-2 text-sm text-muted-foreground">
                              {format(e.date, "d MMM yyyy", { locale: id })} • {e.mode}
                              {e.location ? ` • ${e.location}` : ""}
                            </div>
                          </div>
                          <Badge className="rounded-full" variant={e.level === "Advanced" ? "destructive" : e.level === "Intermediate" ? "default" : "secondary"}>
                            {e.level}
                          </Badge>
                        </div>
                        {e.location ? (
                          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 text-primary" />
                            Lokasi: {e.location}
                          </div>
                        ) : null}
                        <div className="mt-5 flex flex-col sm:flex-row gap-3">
                          <Button asChild variant="gradient" className="h-11 px-6">
                            <Link href="/konsultasi">
                              Daftar / Request
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button asChild variant="outline" className="h-11 px-6">
                            <Link href="/kontak">Tanya Admin</Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 rounded-[24px] border bg-background/80 p-6 text-sm text-muted-foreground">
                    Tidak ada event di tanggal ini. Lihat daftar upcoming event di bawah.
                  </div>
                )}
              </div>

              <div className="rounded-[28px] border bg-background/70 p-7 shadow-sm backdrop-blur-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium tracking-wide text-muted-foreground">UPCOMING</div>
                    <div className="mt-1 font-display text-2xl font-semibold text-foreground">Agenda berikutnya</div>
                  </div>
                  <Badge variant="secondary" className="rounded-full">
                    {upcoming.length} event
                  </Badge>
                </div>
                <div className="mt-5 grid gap-3">
                  {upcoming.map((e) => (
                    <button
                      key={e.title}
                      type="button"
                      className="text-left rounded-[22px] border bg-muted/10 px-5 py-4 transition-all hover:-translate-y-0.5 hover:bg-muted/15"
                      onClick={() => setSelected(e.date)}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="font-medium text-foreground">{e.title}</div>
                        <Badge variant="secondary" className="rounded-full">
                          {format(e.date, "d MMM", { locale: id })}
                        </Badge>
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        {e.mode}
                        {e.location ? ` • ${e.location}` : ""} • {e.level}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

