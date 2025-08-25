import { Card, CardContent } from "@/components/ui/card"
import { Package, Users, Award, Clock } from "lucide-react"

export function StatsSection() {
  const stats = [
    {
      icon: Package,
      value: "500+",
      label: "Productos en Stock",
      description: "Amplio inventario disponible",
    },
    {
      icon: Users,
      value: "1,200+",
      label: "Técnicos Confían",
      description: "Profesionales satisfechos",
    },
    {
      icon: Award,
      value: "98%",
      label: "Calidad Garantizada",
      description: "Productos originales",
    },
    {
      icon: Clock,
      value: "24h",
      label: "Envío Rápido",
      description: "Entrega express disponible",
    },
  ]

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-sans mb-4">Números que nos Respaldan</h2>
          <p className="text-muted-foreground font-serif max-w-2xl mx-auto">
            La confianza de miles de técnicos profesionales nos motiva a seguir mejorando cada día
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-accent/20 transition-colors">
                    <IconComponent className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent mb-1">{stat.value}</div>
                    <div className="font-semibold text-sm mb-1">{stat.label}</div>
                    <div className="text-xs text-muted-foreground">{stat.description}</div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
