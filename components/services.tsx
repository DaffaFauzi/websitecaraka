import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Car, FileText, Shield, Ship, TrendingUp } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: <Building2 className="w-6 h-6 text-primary" />,
      title: "Asuransi Konstruksi",
      description:
        "Pendampingan penutupan CAR/EAR sesuai kontrak, kebutuhan tender, dan profil risiko proyek.",
    },
    {
      icon: <Car className="w-6 h-6 text-primary" />,
      title: "Asuransi Kendaraan",
      description: "Program proteksi kendaraan operasional dengan pengaturan limit, deductible, dan risiko utama.",
    },
    {
      icon: <Shield className="w-6 h-6 text-primary" />,
      title: "Asuransi Properti",
      description: "Proteksi aset properti, pabrik, dan gudang dengan rekomendasi risk improvement yang terukur.",
    },
    {
      icon: <Ship className="w-6 h-6 text-primary" />,
      title: "Marine Cargo Insurance",
      description: "Cakupan pengiriman barang domestik dan internasional dengan skema ICC yang sesuai kebutuhan.",
    },
    {
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: "Engineering Insurance",
      description: "Review risiko mesin, breakdown, dan operasi untuk memastikan struktur polis dan klausul tepat.",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      title: "Risk Management Consulting",
      description:
        "Analisis risiko, penguatan kontrol, serta rekomendasi strategi proteksi untuk meningkatkan ketahanan bisnis.",
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-4 text-balance">
            Layanan & Produk Unggulan
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Layanan kami dirancang untuk memudahkan penutupan asuransi, meningkatkan kualitas proteksi, dan mempercepat
            proses klaim melalui pendampingan yang terstruktur.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border/70 bg-background"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/15 transition-colors">
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg md:text-xl leading-snug">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border bg-background px-6 py-10">
          <div className="flex flex-col gap-2 text-center">
            <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground">Partner & Klien</h3>
            <p className="text-sm md:text-base text-muted-foreground">
              Dipercaya oleh perusahaan dari berbagai sektor industri.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {[
              "Konstruksi",
              "Manufaktur",
              "Logistik",
              "Energi",
              "Perdagangan",
              "Jasa",
            ].map((label) => (
              <div
                key={label}
                className="flex items-center justify-center rounded-xl border bg-muted/20 px-4 py-6"
              >
                <Image
                  src="/placeholder-logo.svg"
                  alt={`Logo klien ${label}`}
                  width={120}
                  height={36}
                  className="h-7 w-auto opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
