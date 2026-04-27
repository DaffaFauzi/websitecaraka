import type { Metadata } from "next"
import TestimonialClient from "./testimonial-client"

export const metadata: Metadata = {
  title: "Testimonial",
  description:
    "Testimonial klien PT Caraka Mulia terkait layanan pialang asuransi, manajemen risiko, dan pendampingan klaim.",
  alternates: { canonical: "/testimonial" },
  openGraph: {
    title: "Testimonial",
    description:
      "Testimonial klien PT Caraka Mulia terkait layanan pialang asuransi, manajemen risiko, dan pendampingan klaim.",
    url: "/testimonial",
  },
}

export default function TestimonialPage() {
  return <TestimonialClient />
}
