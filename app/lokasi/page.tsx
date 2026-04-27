import type { Metadata } from "next"

import LokasiClient from "./lokasi-client"

export const metadata: Metadata = {
  title: "Lokasi",
  description: "Lokasi kantor dan cabang PT Caraka Mulia dengan selector cabang.",
  alternates: { canonical: "/lokasi" },
  openGraph: {
    title: "Lokasi",
    description: "Lokasi kantor dan cabang PT Caraka Mulia dengan selector cabang.",
    url: "/lokasi",
  },
}

export default function LokasiPage() {
  return <LokasiClient />
}

