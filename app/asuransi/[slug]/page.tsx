import type { Metadata } from "next"
import { notFound } from "next/navigation"

import JenisPage, { metadata as jenisMetadata } from "../../produk/page"
import ProdukUnggulanPage, { metadata as produkUnggulanMetadata } from "../../produk-unggulan/page"
import CaraBeliPage, { metadata as caraBeliMetadata } from "../../cara-beli/page"
import PembayaranPage, { metadata as pembayaranMetadata } from "../../pembayaran/page"

type PageProps = { params: { slug: string } }

export function generateMetadata({ params }: PageProps): Metadata {
  switch (params.slug) {
    case "jenis":
      return jenisMetadata
    case "produk-unggulan":
      return produkUnggulanMetadata
    case "cara-beli":
      return caraBeliMetadata
    case "pembayaran":
      return pembayaranMetadata
    default:
      return {}
  }
}

export default function AsuransiSlugPage({ params }: PageProps) {
  switch (params.slug) {
    case "jenis":
      return <JenisPage />
    case "produk-unggulan":
      return <ProdukUnggulanPage />
    case "cara-beli":
      return <CaraBeliPage />
    case "pembayaran":
      return <PembayaranPage />
    default:
      notFound()
  }
}
