"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { ArrowRight, Building2, CalendarDays, Clock, FileText, HandCoins, Landmark, Menu, Shield, Star, Users } from "lucide-react"

export default function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [buyPreview, setBuyPreview] = useState<"produk" | "unggulan" | "cara" | "pembayaran">("produk")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const mobileNavItems = useMemo(
    () => [
      { href: "/", label: "Beranda" },
      { href: "/profil/sejarah", label: "Sejarah" },
      { href: "/profil/visi-misi", label: "Visi & Misi" },
      { href: "/profil/legalitas", label: "Legalitas" },
      { href: "/profil/pemegang-saham", label: "Pemegang Saham" },
      { href: "/profil/pengurus", label: "Pengurus" },
      { href: "/profil/tenaga-ahli", label: "Tenaga Ahli" },
      { href: "/profil/team", label: "Team" },
      { href: "/profil/lokasi", label: "Lokasi" },
      { href: "/asuransi/jenis", label: "Jenis Asuransi" },
      { href: "/asuransi/produk-unggulan", label: "Produk Unggulan" },
      { href: "/asuransi/cara-beli", label: "Cara Beli" },
      { href: "/asuransi/pembayaran", label: "Pembayaran" },
      { href: "/layanan/pustaka", label: "Pustaka" },
      { href: "/layanan/klaim", label: "Klaim" },
      { href: "/layanan/konsultasi", label: "Konsultasi" },
      { href: "/layanan/pelatihan", label: "Pelatihan" },
      { href: "/layanan/berita", label: "Berita" },
      { href: "/mitra", label: "Mitra" },
      { href: "/nasabah/testimoni", label: "Testimoni" },
      { href: "/kontak", label: "Kontak" },
    ],
    [],
  )

  const isRouteActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/" || pathname === "/home"
    if (href === "/layanan/berita") return pathname === "/layanan/berita" || pathname.startsWith("/layanan/berita/")
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const isProfilActive = pathname.startsWith("/profil/") || pathname === "/sejarah" || pathname === "/visi-misi" || pathname === "/legalitas"

  const isBuyActive =
    pathname.startsWith("/asuransi/") ||
    pathname === "/produk" ||
    pathname === "/produk-unggulan" ||
    pathname === "/cara-beli" ||
    pathname === "/pembayaran"

  const isLayananActive = pathname.startsWith("/layanan/") || pathname === "/layanan"

  const isNasabahActive = pathname.startsWith("/nasabah/") || pathname === "/testimonial"

  const buyPreviewData = useMemo(
    () => ({
      produk: {
        title: "Produk",
        description: "Eksplorasi produk asuransi dengan panel detail yang berubah saat dipilih.",
        bullets: ["Perbandingan cepat", "Detail klausul ringkas", "CTA jelas"],
        href: "/asuransi/jenis",
      },
      unggulan: {
        title: "Produk Unggulan",
        description: "Carousel snap-scroll untuk solusi paling populer.",
        bullets: ["Swipe-friendly", "Highlight benefit", "CTA konsisten"],
        href: "/asuransi/produk-unggulan",
      },
      cara: {
        title: "Cara Beli",
        description: "Step-by-step dengan progress line animasi.",
        bullets: ["Timeline jelas", "Dokumen checklist", "Estimasi proses"],
        href: "/asuransi/cara-beli",
      },
      pembayaran: {
        title: "Pembayaran",
        description: "Daftar kanal pembayaran dengan hover glow dan panduan ringkas.",
        bullets: ["Logo bank", "Instruksi singkat", "Aman & cepat"],
        href: "/asuransi/pembayaran",
      },
    }),
    [],
  )

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,box-shadow,border-color] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        isScrolled
          ? "bg-background/55 backdrop-blur-2xl border-b border-border/60 shadow-[0_1px_0_rgba(255,255,255,0.45)_inset,0_22px_70px_rgba(2,6,23,0.10)]"
          : "bg-transparent",
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-4 py-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
              <span className="text-sm font-semibold tracking-tight">C</span>
              <span className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.24),transparent_55%)]" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-foreground">Caraka</div>
              <div className="text-xs text-muted-foreground">Insurance Broker & Risk Advisory</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center justify-center gap-1">
            <NavigationMenu viewport={false} delayDuration={160} skipDelayDuration={240} className="z-10">
              <NavigationMenuList className="gap-1">
                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      "relative h-10 rounded-xl bg-transparent px-3 text-sm font-medium text-foreground/80 hover:bg-muted/40 hover:text-foreground data-[state=open]:bg-muted/50 data-[state=open]:text-foreground",
                      "after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-[520ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100",
                      isProfilActive ? "text-foreground after:scale-x-100" : "",
                    )}
                  >
                    Profil
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="p-0">
                    <div className="w-[720px] rounded-2xl border bg-background/70 p-3 shadow-2xl backdrop-blur-xl">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border bg-muted/20 p-4">
                          <div className="text-xs font-medium tracking-wide text-muted-foreground">PERUSAHAAN</div>
                          <div className="mt-2 space-y-1">
                            <Link href="/profil/sejarah" passHref legacyBehavior>
                              <NavigationMenuLink className="group rounded-xl px-3 py-2 hover:bg-muted data-[active=true]:bg-muted/50">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-primary" />
                                    <span className="font-medium">Sejarah</span>
                                  </div>
                                  <ArrowRight className="h-4 w-4 opacity-0 -translate-x-0.5 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0.5" />
                                </div>
                                <div className="text-xs text-muted-foreground">Timeline dengan progress indicator</div>
                              </NavigationMenuLink>
                            </Link>
                            <Link href="/profil/visi-misi" passHref legacyBehavior>
                              <NavigationMenuLink className="group rounded-xl px-3 py-2 hover:bg-muted data-[active=true]:bg-muted/50">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <Landmark className="h-4 w-4 text-primary" />
                                    <span className="font-medium">Visi & Misi</span>
                                  </div>
                                  <ArrowRight className="h-4 w-4 opacity-0 -translate-x-0.5 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0.5" />
                                </div>
                                <div className="text-xs text-muted-foreground">Animated text reveal</div>
                              </NavigationMenuLink>
                            </Link>
                            <Link href="/profil/legalitas" passHref legacyBehavior>
                              <NavigationMenuLink className="group rounded-xl px-3 py-2 hover:bg-muted data-[active=true]:bg-muted/50">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <FileText className="h-4 w-4 text-primary" />
                                    <span className="font-medium">Legalitas</span>
                                  </div>
                                  <ArrowRight className="h-4 w-4 opacity-0 -translate-x-0.5 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0.5" />
                                </div>
                                <div className="text-xs text-muted-foreground">Unduh dokumen + hover elevate</div>
                              </NavigationMenuLink>
                            </Link>
                          </div>
                        </div>

                        <div className="rounded-xl border bg-muted/20 p-4">
                          <div className="text-xs font-medium tracking-wide text-muted-foreground">STRUKTUR & TIM</div>
                          <div className="mt-2 space-y-1">
                            <Link href="/profil/pemegang-saham" passHref legacyBehavior>
                              <NavigationMenuLink className="group rounded-xl px-3 py-2 hover:bg-muted data-[active=true]:bg-muted/50">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <HandCoins className="h-4 w-4 text-primary" />
                                    <span className="font-medium">Pemegang Saham</span>
                                  </div>
                                  <ArrowRight className="h-4 w-4 opacity-0 -translate-x-0.5 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0.5" />
                                </div>
                                <div className="text-xs text-muted-foreground">Animated bar chart</div>
                              </NavigationMenuLink>
                            </Link>
                            <Link href="/profil/pengurus" passHref legacyBehavior>
                              <NavigationMenuLink className="group rounded-xl px-3 py-2 hover:bg-muted data-[active=true]:bg-muted/50">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4 text-primary" />
                                    <span className="font-medium">Pengurus</span>
                                  </div>
                                  <ArrowRight className="h-4 w-4 opacity-0 -translate-x-0.5 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0.5" />
                                </div>
                                <div className="text-xs text-muted-foreground">Klik untuk modal detail</div>
                              </NavigationMenuLink>
                            </Link>
                            <Link href="/profil/team" passHref legacyBehavior>
                              <NavigationMenuLink className="group rounded-xl px-3 py-2 hover:bg-muted data-[active=true]:bg-muted/50">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <Building2 className="h-4 w-4 text-primary" />
                                    <span className="font-medium">Team</span>
                                  </div>
                                  <ArrowRight className="h-4 w-4 opacity-0 -translate-x-0.5 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0.5" />
                                </div>
                                <div className="text-xs text-muted-foreground">Hover social media reveal</div>
                              </NavigationMenuLink>
                            </Link>
                            <Link href="/profil/lokasi" passHref legacyBehavior>
                              <NavigationMenuLink className="group rounded-xl px-3 py-2 hover:bg-muted data-[active=true]:bg-muted/50">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <Landmark className="h-4 w-4 text-primary" />
                                    <span className="font-medium">Lokasi</span>
                                  </div>
                                  <ArrowRight className="h-4 w-4 opacity-0 -translate-x-0.5 transition-all duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0.5" />
                                </div>
                                <div className="text-xs text-muted-foreground">Multi cabang + selector</div>
                              </NavigationMenuLink>
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border bg-background p-4">
                        <div>
                          <div className="text-sm font-semibold text-foreground">Tenaga Ahli</div>
                          <div className="text-xs text-muted-foreground">Skill tags dengan color coding untuk area expertise.</div>
                        </div>
                        <Button asChild size="sm" variant="outline" className="h-9">
                          <Link href="/profil/tenaga-ahli">
                            Lihat
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      "relative h-10 rounded-xl bg-transparent px-3 text-sm font-medium text-foreground/80 hover:bg-muted/40 hover:text-foreground data-[state=open]:bg-muted/50 data-[state=open]:text-foreground",
                      "after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100",
                      isBuyActive ? "text-foreground after:scale-x-100" : "",
                    )}
                  >
                    Beli Asuransi
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="p-0">
                    <div className="w-[820px] rounded-2xl border bg-background/70 p-3 shadow-2xl backdrop-blur-xl">
                      <div className="grid grid-cols-[280px_1fr] gap-3">
                        <div className="rounded-xl border bg-muted/20 p-3">
                          <div className="text-xs font-medium tracking-wide text-muted-foreground">MENU</div>
                          <div className="mt-2 space-y-1">
                            {([
                              { key: "produk", label: "Jenis Asuransi", icon: <Shield className="h-4 w-4 text-primary" />, href: "/asuransi/jenis" },
                              { key: "unggulan", label: "Produk Unggulan", icon: <Star className="h-4 w-4 text-primary" />, href: "/asuransi/produk-unggulan" },
                              { key: "cara", label: "Cara Beli", icon: <ArrowRight className="h-4 w-4 text-primary" />, href: "/asuransi/cara-beli" },
                              { key: "pembayaran", label: "Pembayaran", icon: <HandCoins className="h-4 w-4 text-primary" />, href: "/asuransi/pembayaran" },
                            ] as const).map((item) => (
                              <Link
                                key={item.key}
                                href={item.href}
                                onMouseEnter={() => setBuyPreview(item.key)}
                                className={cn(
                                  "group flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors",
                                  buyPreview === item.key ? "bg-muted text-foreground" : "text-foreground/80 hover:bg-muted/60 hover:text-foreground",
                                )}
                              >
                                <div className="flex items-center gap-2">
                                  <span className="transition-transform duration-300 group-hover:scale-[1.06]">{item.icon}</span>
                                  <span className="font-medium">{item.label}</span>
                                </div>
                                <ArrowRight className={cn("h-4 w-4 transition-all duration-300", buyPreview === item.key ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1 group-hover:opacity-70 group-hover:translate-x-0")} />
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="relative overflow-hidden rounded-xl border bg-[linear-gradient(135deg,rgba(2,6,23,0.98),rgba(2,6,23,0.86),rgba(30,58,138,0.78),rgba(88,28,135,0.55))] p-6 text-white shadow-xl">
                          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35),transparent_60%)] blur-3xl" />
                          <div className="pointer-events-none absolute -left-28 -bottom-28 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.28),transparent_60%)] blur-3xl" />
                          <div className="text-xs font-medium tracking-wide text-white/70">PREVIEW</div>
                          <div className="mt-2 font-display text-2xl font-semibold tracking-tight">{buyPreviewData[buyPreview].title}</div>
                          <div className="mt-2 text-sm text-white/75">{buyPreviewData[buyPreview].description}</div>
                          <div className="mt-5 grid gap-2">
                            {buyPreviewData[buyPreview].bullets.map((b) => (
                              <div key={b} className="rounded-2xl border border-white/12 bg-white/10 px-4 py-3 backdrop-blur-xl">
                                <div className="text-sm">{b}</div>
                              </div>
                            ))}
                          </div>
                          <div className="mt-6">
                            <Button asChild size="sm" variant="gradient" className="h-9">
                              <Link href={buyPreviewData[buyPreview].href}>
                                Buka Halaman
                                <ArrowRight className="h-4 w-4" />
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      "relative h-10 rounded-xl bg-transparent px-3 text-sm font-medium text-foreground/80 hover:bg-muted/40 hover:text-foreground data-[state=open]:bg-muted/50 data-[state=open]:text-foreground",
                      "after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100",
                      isLayananActive ? "text-foreground after:scale-x-100" : "",
                    )}
                  >
                    Layanan
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="p-0">
                    <div className="w-[520px] rounded-2xl border bg-background/70 p-3 shadow-2xl backdrop-blur-xl">
                      <div className="grid gap-2">
                        {[
                          { href: "/layanan/pustaka", label: "Pustaka", desc: "Featured article + kategori", icon: <FileText className="h-4 w-4 text-primary" /> },
                          { href: "/layanan/klaim", label: "Klaim", desc: "Flow UX jelas + CTA sticky", icon: <Shield className="h-4 w-4 text-primary" /> },
                          { href: "/layanan/konsultasi", label: "Konsultasi", desc: "Form + validation + success state", icon: <ArrowRight className="h-4 w-4 text-primary" /> },
                          { href: "/layanan/pelatihan", label: "Pelatihan", desc: "Calendar view + upcoming event", icon: <CalendarDays className="h-4 w-4 text-primary" /> },
                          { href: "/layanan/berita", label: "Berita", desc: "Trending sidebar + kategori", icon: <Clock className="h-4 w-4 text-primary" /> },
                        ].map((item) => (
                          <Link key={item.href} href={item.href} passHref legacyBehavior>
                            <NavigationMenuLink className="group rounded-xl border bg-muted/10 p-4 hover:bg-muted/30">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 font-medium text-foreground">
                                  {item.icon}
                                  {item.label}
                                </div>
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                              </div>
                              <div className="text-xs text-muted-foreground">{item.desc}</div>
                            </NavigationMenuLink>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link
                    href="/mitra"
                    aria-current={isRouteActive("/mitra") ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-xl px-3 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground hover:bg-muted/40",
                      "after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100",
                      isRouteActive("/mitra") ? "text-foreground after:scale-x-100" : "",
                    )}
                  >
                    Mitra
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      "relative h-10 rounded-xl bg-transparent px-3 text-sm font-medium text-foreground/80 hover:bg-muted/40 hover:text-foreground data-[state=open]:bg-muted/50 data-[state=open]:text-foreground",
                      "after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100",
                      isNasabahActive ? "text-foreground after:scale-x-100" : "",
                    )}
                  >
                    Nasabah
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="p-0">
                    <div className="w-[440px] rounded-2xl border bg-background/70 p-3 shadow-2xl backdrop-blur-xl">
                      <div className="grid gap-2">
                        {[
                          { href: "/nasabah/testimoni", label: "Testimoni", desc: "Slider + rating + quote highlight", icon: <Star className="h-4 w-4 text-primary" /> },
                        ].map((item) => (
                          <Link key={item.href} href={item.href} passHref legacyBehavior>
                            <NavigationMenuLink className="group rounded-xl border bg-muted/10 p-4 hover:bg-muted/30">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 font-medium text-foreground">
                                  {item.icon}
                                  {item.label}
                                </div>
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                              </div>
                              <div className="text-xs text-muted-foreground">{item.desc}</div>
                            </NavigationMenuLink>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link
                    href="/kontak"
                    aria-current={isRouteActive("/kontak") ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-xl px-3 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground hover:bg-muted/40",
                      "after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100",
                      isRouteActive("/kontak") ? "text-foreground after:scale-x-100" : "",
                    )}
                  >
                    Kontak
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <Button asChild size="lg" className="hidden lg:inline-flex h-10 px-5">
              <Link href="/layanan/konsultasi">Konsultasi Gratis</Link>
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button
                  size="icon"
                  variant="outline"
                  className="lg:hidden bg-background/70 backdrop-blur-xl"
                  aria-label="Buka menu"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="p-0">
                <SheetHeader className="border-b">
                  <SheetTitle className="text-left">Menu</SheetTitle>
                </SheetHeader>
                <div className="px-4 py-4">
                  <nav className="flex flex-col gap-1">
                    {mobileNavItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isRouteActive(item.href) ? "page" : undefined}
                        className={cn(
                          "rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                          isRouteActive(item.href) && !item.href.startsWith("/#")
                            ? "bg-primary/10 text-primary"
                            : "text-foreground/80 hover:text-foreground hover:bg-muted",
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-4">
                    <Button asChild className="w-full">
                      <Link href="/layanan/konsultasi">Konsultasi Gratis</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
