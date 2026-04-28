import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Inter, Poppins } from 'next/font/google'
import Header from '@/components/header'
import Footer from '@/components/footer'
import BackToTop from '@/components/back-to-top'
import ScrollProgress from '@/components/scroll-progress'
import StickyConsultCTA from '@/components/sticky-consult-cta'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ptcarakamulia.co.id'),
  title: {
    default: 'PT Caraka Mulia',
    template: '%s | PT Caraka Mulia',
  },
  description:
    'PT Caraka Mulia adalah perusahaan pialang asuransi dan konsultan manajemen risiko yang membantu perusahaan melindungi aset, mengelola risiko, dan mempercepat penanganan klaim.',
  applicationName: 'PT Caraka Mulia',
  keywords: [
    'pialang asuransi',
    'insurance broker',
    'konsultan asuransi',
    'manajemen risiko',
    'risk management',
    'penempatan asuransi',
    'pendampingan klaim',
    'asuransi konstruksi',
    'asuransi properti',
    'asuransi kendaraan',
    'marine cargo insurance',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'PT Caraka Mulia',
    title: 'PT Caraka Mulia',
    description:
      'Pialang asuransi & konsultan manajemen risiko untuk penempatan asuransi, analisis risiko, dan pendampingan klaim.',
    url: '/',
    images: [
      {
        url: '/modern-office-building-background.jpg',
        width: 1600,
        height: 900,
        alt: 'PT Caraka Mulia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PT Caraka Mulia',
    description:
      'Pialang asuransi & konsultan manajemen risiko untuk penempatan asuransi, analisis risiko, dan pendampingan klaim.',
    images: ['/modern-office-building-background.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
}

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ptcarakamulia.co.id'

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PT Caraka Mulia',
    url: siteUrl,
    logo: `${siteUrl}/brand/carakamulia-mark.svg`,
    description:
      'Perusahaan pialang asuransi dan konsultan manajemen risiko untuk kebutuhan korporasi dan bisnis.',
    sameAs: [],
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PT Caraka Mulia',
    url: siteUrl,
    inLanguage: 'id-ID',
  }

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'PT Caraka Mulia',
    url: siteUrl,
    image: `${siteUrl}/modern-office-building-background.jpg`,
    telephone: '+62 21 1234 5678',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Jend. Sudirman',
      addressLocality: 'Jakarta',
      addressCountry: 'ID',
    },
  }

  return (
    <html lang="id" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans">
        <ScrollProgress />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:shadow-lg focus:outline-none"
        >
          Lewati ke konten utama
        </a>
        <Header />
        <main id="main" className="pt-20">
          {children}
        </main>
        <Footer />
        <StickyConsultCTA />
        <BackToTop />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema, websiteSchema, localBusinessSchema]),
          }}
        />
      </body>
    </html>
  )
}
