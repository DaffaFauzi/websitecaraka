import type { Metadata } from "next"
import KontakClient from "./kontak-client"

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi PT Caraka Mulia untuk konsultasi pialang asuransi, manajemen risiko, dan pendampingan klaim.",
  alternates: { canonical: "/kontak" },
  openGraph: {
    title: "Kontak",
    description:
      "Hubungi PT Caraka Mulia untuk konsultasi pialang asuransi, manajemen risiko, dan pendampingan klaim.",
    url: "/kontak",
  },
}

export default function KontakPage() {
  return <KontakClient />
}
