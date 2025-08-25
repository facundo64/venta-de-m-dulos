"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CheckCircle, Package, Mail, Phone } from "lucide-react"

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <Card>
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>

                <h1 className="text-3xl font-bold mb-4">¡Pedido Confirmado!</h1>
                <p className="text-muted-foreground mb-6">
                  Tu pedido ha sido recibido y está siendo procesado. Te enviaremos un email con los detalles de
                  seguimiento.
                </p>

                {orderId && (
                  <div className="bg-muted/50 rounded-lg p-4 mb-6">
                    <p className="text-sm text-muted-foreground">Número de Pedido</p>
                    <p className="font-mono font-bold text-lg">{orderId}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-semibold text-sm">Confirmación</h3>
                    <p className="text-xs text-muted-foreground">Email enviado</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Package className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-semibold text-sm">Preparación</h3>
                    <p className="text-xs text-muted-foreground">24-48 horas</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Phone className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-semibold text-sm">Seguimiento</h3>
                    <p className="text-xs text-muted-foreground">Notificaciones SMS</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Link href="/catalog">
                    <Button size="lg" className="w-full">
                      Seguir Comprando
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button variant="outline" size="lg" className="w-full bg-transparent">
                      Volver al Inicio
                    </Button>
                  </Link>
                </div>

                <div className="mt-8 pt-6 border-t text-sm text-muted-foreground">
                  <p>¿Necesitas ayuda? Contáctanos:</p>
                  <p>📧 info@cellpartspro.com | 📱 +54 11 1234-5678</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
