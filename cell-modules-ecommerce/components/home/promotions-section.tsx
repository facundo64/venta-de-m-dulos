import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Percent, Gift, Zap } from "lucide-react"

export function PromotionsSection() {
  const promotions = [
    {
      id: 1,
      title: "Descuento por Volumen",
      description: "15% OFF comprando 5 o más productos",
      icon: Percent,
      color: "bg-green-500",
      link: "/catalog",
    },
    {
      id: 2,
      title: "Combo Reparación",
      description: "Pantalla + Batería con 20% descuento",
      icon: Gift,
      color: "bg-blue-500",
      link: "/catalog?combo=repair",
    },
    {
      id: 3,
      title: "Envío Express",
      description: "Gratis en compras mayores a $50.000",
      icon: Zap,
      color: "bg-purple-500",
      link: "/shipping",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-sans mb-4">Promociones Especiales</h2>
          <p className="text-muted-foreground font-serif max-w-2xl mx-auto">
            Aprovecha nuestras ofertas exclusivas para técnicos profesionales y ahorra en tus compras
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {promotions.map((promo) => {
            const IconComponent = promo.icon
            return (
              <Card key={promo.id} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 text-center space-y-4">
                  <div
                    className={`w-16 h-16 ${promo.color} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform`}
                  >
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{promo.title}</h3>
                    <p className="text-muted-foreground text-sm">{promo.description}</p>
                  </div>
                  <Link href={promo.link}>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors bg-transparent"
                    >
                      Ver Detalles
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-12 bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">¿Eres técnico profesional?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Regístrate en nuestro programa de mayoristas y accede a precios especiales, descuentos exclusivos y
            condiciones de pago preferenciales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">Registrarse como Mayorista</Button>
            <Button variant="outline" size="lg">
              Más Información
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
