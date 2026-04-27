import type { Metadata } from "next"

import CaraBeliClient from "./cara-beli-client"

export const metadata: Metadata = {
  title: "Cara Beli",
  description: "Langkah pembelian asuransi melalui PT Caraka Mulia dengan progress line animasi.",
  alternates: { canonical: "/cara-beli" },
  openGraph: {
    title: "Cara Beli",
    description: "Langkah pembelian asuransi melalui PT Caraka Mulia dengan progress line animasi.",
    url: "/cara-beli",
  },
}

export default function CaraBeliPage() {
  return <CaraBeliClient />
}

