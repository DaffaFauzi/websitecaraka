import type { Metadata } from "next"

import PelatihanClient from "./pelatihan-client"

export const metadata: Metadata = {
  title: "Pelatihan",
  description: "Calendar view dan daftar upcoming event pelatihan.",
  alternates: { canonical: "/pelatihan" },
  openGraph: {
    title: "Pelatihan",
    description: "Calendar view dan daftar upcoming event pelatihan.",
    url: "/pelatihan",
  },
}

export default function PelatihanPage() {
  return <PelatihanClient />
}

