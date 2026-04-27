import type { Metadata } from "next"

import ProdukUnggulanClient from "./produk-unggulan-client"

export const metadata: Metadata = {
  title: "Produk Unggulan",
  description: "Carousel snap-scroll untuk produk unggulan PT Caraka Mulia.",
  alternates: { canonical: "/produk-unggulan" },
  openGraph: {
    title: "Produk Unggulan",
    description: "Carousel snap-scroll untuk produk unggulan PT Caraka Mulia.",
    url: "/produk-unggulan",
  },
}

export default function ProdukUnggulanPage() {
  return <ProdukUnggulanClient />
}

