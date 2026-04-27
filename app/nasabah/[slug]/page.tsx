import type { Metadata } from "next"
import { notFound } from "next/navigation"

import TestimoniPage, { metadata as testimoniMetadata } from "../../testimonial/page"

type PageProps = { params: { slug: string } }

export function generateMetadata({ params }: PageProps): Metadata {
  if (params.slug === "testimoni") return testimoniMetadata
  return {}
}

export default function NasabahSlugPage({ params }: PageProps) {
  if (params.slug === "testimoni") return <TestimoniPage />
  notFound()
}
