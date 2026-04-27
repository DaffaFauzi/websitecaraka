import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Mail } from "lucide-react"

export default function Team() {
  const teamMembers = [
    {
      name: "Ahmad Rizki",
      position: "Senior Insurance Broker",
      image: "/placeholder-user.jpg",
      description:
        "Memimpin penempatan program asuransi korporasi dan memastikan struktur polis selaras dengan kebutuhan kontrak serta operasional.",
      skills: ["Placement Strategy", "Policy Wording", "Negotiation"],
      social: {
        linkedin: "#",
        email: "info@ptcarakamulia.co.id",
      },
    },
    {
      name: "Sari Dewi",
      position: "Head of Risk Advisory",
      image: "/placeholder-user.jpg",
      description:
        "Menyusun risk assessment, rekomendasi kontrol, dan roadmap proteksi untuk meningkatkan ketahanan bisnis klien.",
      skills: ["Risk Assessment", "Risk Survey", "Business Continuity"],
      social: {
        linkedin: "#",
        email: "info@ptcarakamulia.co.id",
      },
    },
    {
      name: "Budi Santoso",
      position: "Claims Specialist",
      image: "/placeholder-user.jpg",
      description:
        "Mendampingi proses klaim dari pemberitahuan awal, koordinasi survey, hingga negosiasi settlement yang transparan.",
      skills: ["Claims Handling", "Documentation", "Settlement Support"],
      social: {
        linkedin: "#",
        email: "info@ptcarakamulia.co.id",
      },
    },
    {
      name: "Maya Putri",
      position: "Placement & Underwriting Support",
      image: "/placeholder-user.jpg",
      description:
        "Mengelola data underwriting, kebutuhan survey, dan penyusunan slip untuk memastikan proses penutupan berjalan efektif.",
      skills: ["Underwriting Data", "Slip Preparation", "Compliance"],
      social: {
        linkedin: "#",
        email: "info@ptcarakamulia.co.id",
      },
    },
    {
      name: "Andi Wijaya",
      position: "Account Manager",
      image: "/placeholder-user.jpg",
      description:
        "Menjadi penghubung utama klien untuk koordinasi kebutuhan program proteksi, endorsement, dan service level.",
      skills: ["Client Service", "Endorsement", "Program Coordination"],
      social: {
        linkedin: "#",
        email: "info@ptcarakamulia.co.id",
      },
    },
    {
      name: "Lisa Kartika",
      position: "Client Relations",
      image: "/placeholder-user.jpg",
      description:
        "Mendukung komunikasi layanan, kebutuhan dokumen, dan membantu memastikan pengalaman klien konsisten dan responsif.",
      skills: ["Client Communication", "Service Quality", "Documentation"],
      social: {
        linkedin: "#",
        email: "info@ptcarakamulia.co.id",
      },
    },
  ]

  return (
    <section id="team" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Tenaga Ahli
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Tim broker, konsultan risiko, dan spesialis klaim yang berfokus pada kejelasan proses, kualitas proteksi, dan
            layanan yang responsif.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="relative mb-6">
                  <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full ring-1 ring-border group-hover:ring-primary/40 transition-colors">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      sizes="128px"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.position}</p>
                <p className="text-muted-foreground text-sm mb-4 text-pretty">{member.description}</p>

                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {member.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex justify-center space-x-3">
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {member.social.email && (
                    <a
                      href={`mailto:${member.social.email}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="Email"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
