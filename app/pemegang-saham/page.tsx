import type { Metadata } from "next"

import PemegangSahamClient from "./pemegang-saham-client"

export const metadata: Metadata = {
  title: "Pemegang Saham",
  description: "Struktur kepemilikan PT Caraka Mulia ditampilkan secara ringkas dengan visual chart.",
  alternates: { canonical: "/pemegang-saham" },
  openGraph: {
    title: "Pemegang Saham",
    description: "Struktur kepemilikan PT Caraka Mulia ditampilkan secara ringkas dengan visual chart.",
    url: "/pemegang-saham",
  },
}

export default function PemegangSahamPage() {
  return <PemegangSahamClient />
}

