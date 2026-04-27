import type { Metadata } from "next"

import ProdukClient from "./produk-client"

export const metadata: Metadata = {
  title: "Produk",
  description: "Produk asuransi yang ditangani PT Caraka Mulia dengan hover-reveal detail dan CTA.",
  alternates: { canonical: "/produk" },
  openGraph: {
    title: "Produk",
    description: "Produk asuransi yang ditangani PT Caraka Mulia dengan hover-reveal detail dan CTA.",
    url: "/produk",
  },
}

export default function ProdukPage() {
  return <ProdukClient />
}
