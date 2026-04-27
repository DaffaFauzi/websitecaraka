import type { Metadata } from "next"

import PengurusClient from "./pengurus-client"

export const metadata: Metadata = {
  title: "Pengurus",
  description: "Struktur pengurus PT Caraka Mulia dengan detail per peran dan profil.",
  alternates: { canonical: "/pengurus" },
  openGraph: {
    title: "Pengurus",
    description: "Struktur pengurus PT Caraka Mulia dengan detail per peran dan profil.",
    url: "/pengurus",
  },
}

export default function PengurusPage() {
  return <PengurusClient />
}

