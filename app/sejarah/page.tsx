import type { Metadata } from "next"

import SejarahClient from "./sejarah-client"

export const metadata: Metadata = {
  title: "Sejarah",
  description: "Sejarah PT Caraka Mulia: perjalanan, milestone penting, dan evolusi layanan pialang asuransi.",
  alternates: { canonical: "/sejarah" },
  openGraph: {
    title: "Sejarah",
    description: "Sejarah PT Caraka Mulia: perjalanan, milestone penting, dan evolusi layanan pialang asuransi.",
    url: "/sejarah",
  },
}

export default function SejarahPage() {
  return <SejarahClient />
}

