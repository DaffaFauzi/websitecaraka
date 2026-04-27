import type { Metadata } from "next"

import VisiMisiClient from "./visi-misi-client"

export const metadata: Metadata = {
  title: "Visi & Misi",
  description: "Visi dan misi PT Caraka Mulia sebagai pialang asuransi dan konsultan manajemen risiko.",
  alternates: { canonical: "/visi-misi" },
  openGraph: {
    title: "Visi & Misi",
    description: "Visi dan misi PT Caraka Mulia sebagai pialang asuransi dan konsultan manajemen risiko.",
    url: "/visi-misi",
  },
}

export default function VisiMisiPage() {
  return <VisiMisiClient />
}

