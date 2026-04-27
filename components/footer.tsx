import Link from "next/link"
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(2,6,23,1),rgba(2,6,23,0.96))] text-white">
      <div className="container-premium py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">Caraka</h3>
              <p className="text-white/70 text-sm leading-relaxed mt-2">
                Broker asuransi dan risk advisory untuk membantu bisnis merancang program proteksi, menempatkan polis
                secara tepat, dan mempercepat pendampingan klaim.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-white/70">
                <MapPin className="w-4 h-4 flex-shrink-0 text-white/70" />
                <span>Jakarta, Indonesia</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-white/70">
                <Phone className="w-4 h-4 flex-shrink-0 text-white/70" />
                <span>+62 21 1234 5678</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-white/70">
                <Mail className="w-4 h-4 flex-shrink-0 text-white/70" />
                <span>info@ptcarakamulia.co.id</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Layanan</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/layanan" className="text-sm text-white/70 hover:text-white transition-colors">
                  Risk Management Consulting
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="text-sm text-white/70 hover:text-white transition-colors">
                  Penempatan Asuransi
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="text-sm text-white/70 hover:text-white transition-colors">
                  Analisis & Audit Risiko
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="text-sm text-white/70 hover:text-white transition-colors">
                  Tender Assistance
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="text-sm text-white/70 hover:text-white transition-colors">
                  Pendampingan Klaim
                </Link>
              </li>
              <li>
                <Link href="/produk-asuransi" className="text-sm text-white/70 hover:text-white transition-colors">
                  Produk Asuransi
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/#tentang-kami" className="text-sm text-white/70 hover:text-white transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/tenaga-ahli" className="text-sm text-white/70 hover:text-white transition-colors">
                  Tenaga Ahli
                </Link>
              </li>
              <li>
                <Link href="/berita" className="text-sm text-white/70 hover:text-white transition-colors">
                  Berita
                </Link>
              </li>
              <li>
                <Link href="/pustaka-klausa" className="text-sm text-white/70 hover:text-white transition-colors">
                  Pustaka Klausa
                </Link>
              </li>
              <li>
                <Link href="/testimonial" className="text-sm text-white/70 hover:text-white transition-colors">
                  Testimonial
                </Link>
              </li>
              <li>
                <Link href="/#kontak" className="text-sm text-white/70 hover:text-white transition-colors">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Sosial</h4>
            <p className="text-sm text-white/70 mb-4">
              Ikuti pembaruan dan insight seputar risiko, proteksi, dan klaim.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 text-white/80 transition-all hover:bg-white/15 hover:text-white hover:scale-[1.05] active:scale-[0.98]"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 text-white/80 transition-all hover:bg-white/15 hover:text-white hover:scale-[1.05] active:scale-[0.98]"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 text-white/80 transition-all hover:bg-white/15 hover:text-white hover:scale-[1.05] active:scale-[0.98]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)]" />
        <div className="pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-white/60">
              © {currentYear} Caraka. Seluruh hak cipta dilindungi undang-undang.
            </p>
            <div className="flex items-center space-x-6">
              <Link href="/" className="text-sm text-white/60 hover:text-white transition-colors">
                Beranda
              </Link>
              <Link href="/#tentang-kami" className="text-sm text-white/60 hover:text-white transition-colors">
                Tentang Kami
              </Link>
              <Link href="/#kontak" className="text-sm text-white/60 hover:text-white transition-colors">
                Hubungi
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
