import type { Metadata } from "next"

import KlaimClient from "./klaim-client"

export const metadata: Metadata = {
  title: "Klaim",
  description: "Flow klaim yang jelas dengan checklist dokumen, milestone, dan CTA sticky.",
  alternates: { canonical: "/klaim" },
  openGraph: {
    title: "Klaim",
    description: "Flow klaim yang jelas dengan checklist dokumen, milestone, dan CTA sticky.",
    url: "/klaim",
  },
}

export default function KlaimPage() {
  return <KlaimClient />
}
