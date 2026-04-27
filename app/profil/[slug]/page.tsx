import type { Metadata } from "next"
import { notFound } from "next/navigation"

import SejarahPage, { metadata as sejarahMetadata } from "../../sejarah/page"
import VisiMisiPage, { metadata as visiMisiMetadata } from "../../visi-misi/page"
import LegalitasPage, { metadata as legalitasMetadata } from "../../legalitas/page"
import PemegangSahamPage, { metadata as pemegangSahamMetadata } from "../../pemegang-saham/page"
import PengurusPage, { metadata as pengurusMetadata } from "../../pengurus/page"
import TenagaAhliPage, { metadata as tenagaAhliMetadata } from "../../tenaga-ahli/page"
import TeamPage, { metadata as teamMetadata } from "../../team/page"
import LokasiPage, { metadata as lokasiMetadata } from "../../lokasi/page"

type PageProps = { params: { slug: string } }

export function generateMetadata({ params }: PageProps): Metadata {
  switch (params.slug) {
    case "sejarah":
      return sejarahMetadata
    case "visi-misi":
      return visiMisiMetadata
    case "legalitas":
      return legalitasMetadata
    case "pemegang-saham":
      return pemegangSahamMetadata
    case "pengurus":
      return pengurusMetadata
    case "tenaga-ahli":
      return tenagaAhliMetadata
    case "team":
      return teamMetadata
    case "lokasi":
      return lokasiMetadata
    default:
      return {}
  }
}

export default function ProfilSlugPage({ params }: PageProps) {
  switch (params.slug) {
    case "sejarah":
      return <SejarahPage />
    case "visi-misi":
      return <VisiMisiPage />
    case "legalitas":
      return <LegalitasPage />
    case "pemegang-saham":
      return <PemegangSahamPage />
    case "pengurus":
      return <PengurusPage />
    case "tenaga-ahli":
      return <TenagaAhliPage />
    case "team":
      return <TeamPage />
    case "lokasi":
      return <LokasiPage />
    default:
      notFound()
  }
}
