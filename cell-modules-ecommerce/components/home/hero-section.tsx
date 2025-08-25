import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Search, Shield, Truck, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-background to-muted/30 py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold font-sans leading-tight">
                Módulos de Celulares
                <span className="text-accent block">Profesionales</span>
              </h1>
              <p className="text-xl text-muted-foreground font-serif leading-relaxed">
                Tu proveedor confiable de pantallas, baterías, cámaras y repuestos originales. Calidad garantizada para
                técnicos profesionales.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/catalog">
                <Button size="lg" className="w-full sm:w-auto">
                  <Search className="mr-2 h-5 w-5" />
                  Explorar Catálogo
                </Button>
              </Link>
              <Link href="/catalog?condition=nuevo">
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  Ver Productos Nuevos
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Garantía</h3>
                  <p className="text-xs text-muted-foreground">Hasta 12 meses</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Truck className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Envío Rápido</h3>
                  <p className="text-xs text-muted-foreground">24-48 horas</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Stock</h3>
                  <p className="text-xs text-muted-foreground">Siempre disponible</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/5 to-accent/20 p-8 flex items-center justify-center">
              <img
                src="/professional-mobile-phone-repair-parts-and-modules.png"
                alt="Módulos de celulares profesionales"
                className="w-full h-full object-contain"
              />
            </div>
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 bg-card border rounded-lg p-3 shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <span className="text-xs font-medium">Stock disponible</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-card border rounded-lg p-3 shadow-lg">
              <div className="text-center">
                <div className="text-lg font-bold text-accent">500+</div>
                <div className="text-xs text-muted-foreground">Productos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
