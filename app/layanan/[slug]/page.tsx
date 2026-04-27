import type { Metadata } from "next"
import { notFound } from "next/navigation"

import PustakaPage, { metadata as pustakaMetadata } from "../../pustaka-klausa/page"
import KlaimPage, { metadata as klaimMetadata } from "../../klaim/page"
import KonsultasiPage, { metadata as konsultasiMetadata } from "../../konsultasi/page"
import PelatihanPage, { metadata as pelatihanMetadata } from "../../pelatihan/page"
import BeritaPage, { metadata as beritaMetadata } from "../../berita/page"

type PageProps = { params: { slug: string } }

export function generateMetadata({ params }: PageProps): Metadata {
  switch (params.slug) {
    case "pustaka":
      return pustakaMetadata
    case "klaim":
      return klaimMetadata
    case "konsultasi":
      return konsultasiMetadata
    case "pelatihan":
      return pelatihanMetadata
    case "berita":
      return beritaMetadata
    default:
      return {}
  }
}

export default function LayananSlugPage({ params }: PageProps) {
  switch (params.slug) {
    case "pustaka":
      return <PustakaPage />
    case "klaim":
      return <KlaimPage />
    case "konsultasi":
      return <KonsultasiPage />
    case "pelatihan":
      return <PelatihanPage />
    case "berita":
      return <BeritaPage />
    default:
      notFound()
  }
}
