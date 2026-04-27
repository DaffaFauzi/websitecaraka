import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Portfolio() {
  const products = [
    {
      title: "Asuransi Konstruksi (CAR/EAR)",
      description:
        "Proteksi menyeluruh untuk proyek konstruksi dari risiko material damage hingga third party liability sesuai kontrak.",
      image: "/modern-office-building-background.jpg",
      tags: ["CAR", "EAR", "TPL", "Contract Review"],
      category: "Engineering",
    },
    {
      title: "Asuransi Properti (Industrial All Risks)",
      description:
        "Proteksi aset properti, pabrik, gudang, dan peralatan terhadap risiko kebakaran, ledakan, dan kerusakan lainnya.",
      image: "/professional-corporate-website.png",
      tags: ["IAR", "Fire", "Business Interruption", "Risk Survey"],
      category: "Property",
    },
    {
      title: "Asuransi Kendaraan (Fleet)",
      description: "Program proteksi kendaraan operasional dengan opsi perluasan dan pengelolaan klaim yang terstruktur.",
      image: "/inventory-management-dashboard.png",
      tags: ["Comprehensive", "TLO", "Fleet Management", "Claims Assistance"],
      category: "Motor",
    },
    {
      title: "Marine Cargo Insurance",
      description:
        "Proteksi pengiriman barang untuk risiko transit darat/laut/udara, termasuk opsi warehouse-to-warehouse.",
      image: "/modern-ecommerce-interface.png",
      tags: ["ICC(A)", "ICC(B)", "ICC(C)", "Transit"],
      category: "Marine",
    },
    {
      title: "Engineering Insurance (MB/MLOP)",
      description:
        "Proteksi mesin dan peralatan produksi terhadap kerusakan mendadak, serta gangguan usaha akibat breakdown.",
      image: "/healthcare-analytics-dashboard.png",
      tags: ["Machinery Breakdown", "MLOP", "Survey", "Underwriting Data"],
      category: "Engineering",
    },
    {
      title: "Risk Management Advisory",
      description:
        "Analisis risiko dan rekomendasi kontrol untuk meningkatkan ketahanan operasional dan kualitas proteksi.",
      image: "/online-learning-platform.png",
      tags: ["Risk Assessment", "Policy Wording", "Claims Playbook", "Governance"],
      category: "Advisory",
    },
  ]

  return (
    <section id="produk-asuransi" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Produk Asuransi
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Contoh program proteksi yang umum digunakan untuk kebutuhan korporasi. Struktur polis dapat disesuaikan
            berdasarkan profil risiko dan kebutuhan operasional.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-[1.04] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              </div>
              <CardContent className="p-6">
                <div className="mb-2">
                  <Badge variant="secondary" className="text-xs">
                    {product.category}
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{product.title}</h3>
                <p className="text-muted-foreground mb-4 text-pretty">{product.description}</p>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
