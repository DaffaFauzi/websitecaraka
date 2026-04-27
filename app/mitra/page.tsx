import type { Metadata } from "next"

import MitraClient from "./mitra-client"

export const metadata: Metadata = {
  title: "Mitra",
  description: "Daftar mitra asuransi dengan filter kategori (umum/jiwa/dll).",
  alternates: { canonical: "/mitra" },
  openGraph: {
    title: "Mitra",
    description: "Daftar mitra asuransi dengan filter kategori (umum/jiwa/dll).",
    url: "/mitra",
  },
}

export default function MitraPage() {
  return <MitraClient />
}
