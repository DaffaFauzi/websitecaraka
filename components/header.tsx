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
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { Menu } from "lucide-react"

export default function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = useMemo(
    () => [
      { href: "/", label: "Home" },
      { href: "/tentang-kami", label: "Tentang Kami" },
      { href: "/layanan", label: "Layanan" },
      { href: "/produk-asuransi", label: "Produk Asuransi" },
      { href: "/tenaga-ahli", label: "Tenaga Ahli" },
      { href: "/berita", label: "Berita" },
      { href: "/pustaka-klausa", label: "Pustaka Klausa" },
      { href: "/testimonial", label: "Testimonial" },
      { href: "/kontak", label: "Kontak" },
    ],
    [],
  )

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "/home"
    if (href === "/berita") return pathname === "/berita" || pathname.startsWith("/berita/")
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/90 backdrop-blur-md border-b" : "bg-transparent"}`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <span className="text-sm font-semibold tracking-tight">CM</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-foreground">PT Caraka Mulia</div>
              <div className="text-xs text-muted-foreground">Insurance Broker & Risk Advisory</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center">
            <NavigationMenu viewport={false} className="mr-3">
              <NavigationMenuList className="gap-1">
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/"
                      aria-current={isActive("/") ? "page" : undefined}
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "bg-transparent",
                        isActive("/")
                          ? "bg-primary/10 text-primary"
                          : isScrolled
                            ? "text-foreground/80 hover:text-foreground"
                            : "text-foreground/90 hover:text-foreground hover:bg-white/10",
                      )}
                    >
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      "bg-transparent",
                      (isActive("/tentang-kami") || isActive("/tenaga-ahli")) && "bg-primary/10 text-primary",
                      !isScrolled && "hover:bg-white/10",
                    )}
                  >
                    Profil
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[360px]">
                    <div className="grid gap-1 p-1">
                      <NavItem
                        href="/tentang-kami"
                        title="Tentang Kami"
                        description="Profil perusahaan, visi misi, dan pendekatan layanan."
                        active={isActive("/tentang-kami")}
                      />
                      <NavItem
                        href="/tenaga-ahli"
                        title="Tenaga Ahli"
                        description="Tim broker, risk advisory, dan spesialis klaim."
                        active={isActive("/tenaga-ahli")}
                      />
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      "bg-transparent",
                      (isActive("/layanan") || isActive("/produk-asuransi")) && "bg-primary/10 text-primary",
                      !isScrolled && "hover:bg-white/10",
                    )}
                  >
                    Layanan
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[380px]">
                    <div className="grid gap-1 p-1">
                      <NavItem
                        href="/layanan"
                        title="Layanan"
                        description="Risk advisory, penempatan asuransi, dan pendampingan klaim."
                        active={isActive("/layanan")}
                      />
                      <NavItem
                        href="/produk-asuransi"
                        title="Produk Asuransi"
                        description="Contoh program proteksi korporasi dan struktur polis."
                        active={isActive("/produk-asuransi")}
                      />
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className={cn(
                      "bg-transparent",
                      (isActive("/berita") || isActive("/pustaka-klausa") || isActive("/testimonial")) &&
                        "bg-primary/10 text-primary",
                      !isScrolled && "hover:bg-white/10",
                    )}
                  >
                    Insight
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[380px]">
                    <div className="grid gap-1 p-1">
                      <NavItem
                        href="/berita"
                        title="Berita"
                        description="Artikel dan pembaruan seputar risiko dan asuransi."
                        active={isActive("/berita")}
                      />
                      <NavItem
                        href="/pustaka-klausa"
                        title="Pustaka Klausa"
                        description="Ringkasan istilah dan klausul umum pada polis."
                        active={isActive("/pustaka-klausa")}
                      />
                      <NavItem
                        href="/testimonial"
                        title="Testimonial"
                        description="Cerita klien tentang pengalaman layanan kami."
                        active={isActive("/testimonial")}
                      />
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/kontak"
                      aria-current={isActive("/kontak") ? "page" : undefined}
                      className={cn(
                        navigationMenuTriggerStyle(),
                        "bg-transparent",
                        isActive("/kontak")
                          ? "bg-primary/10 text-primary"
                          : isScrolled
                            ? "text-foreground/80 hover:text-foreground"
                            : "text-foreground/90 hover:text-foreground hover:bg-white/10",
                      )}
                    >
                      Kontak
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild className="hidden lg:inline-flex">
              <Link href="/kontak">Konsultasi Gratis</Link>
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button
                  size="icon"
                  variant="outline"
                  className="lg:hidden bg-background/70 backdrop-blur-md"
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
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                          isActive(item.href)
                            ? "bg-primary/10 text-primary"
                            : "text-foreground/80 hover:text-foreground hover:bg-muted"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-4">
                    <Button asChild className="w-full">
                      <Link href="/kontak">Hubungi Kami</Link>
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

function NavItem({
  href,
  title,
  description,
  active,
}: {
  href: string
  title: string
  description: string
  active: boolean
}) {
  return (
    <NavigationMenuLink asChild data-active={active}>
      <Link href={href} className="p-3">
        <div className="font-medium leading-none">{title}</div>
        <div className="text-xs text-muted-foreground mt-1 leading-snug">{description}</div>
      </Link>
    </NavigationMenuLink>
  )
}
