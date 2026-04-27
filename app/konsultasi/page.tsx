import type { Metadata } from "next"

import KonsultasiClient from "./konsultasi-client"

export const metadata: Metadata = {
  title: "Konsultasi",
  description: "Form konsultasi dengan validasi dan success state.",
  alternates: { canonical: "/konsultasi" },
  openGraph: {
    title: "Konsultasi",
    description: "Form konsultasi dengan validasi dan success state.",
    url: "/konsultasi",
  },
}

export default function KonsultasiPage() {
  return <KonsultasiClient />
}

