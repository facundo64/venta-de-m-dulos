"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/lib/store"
import { ShoppingCart, Truck, Shield } from "lucide-react"

export function CartSummary() {
  const { items, getTotalItems, getTotalPrice } = useCartStore()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const subtotal = getTotalPrice()
  const shipping = subtotal > 50000 ? 0 : 5000
  const tax = Math.round(subtotal * 0.21) // 21% IVA
  const total = subtotal + shipping + tax

  const hasLowStock = items.some((item) => item.stock < 5)

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Resumen del Pedido
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Items Summary */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Productos ({getTotalItems()})</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="flex items-center">
                Envío
                {shipping === 0 && <Badge className="ml-2 text-xs">Gratis</Badge>}
              </span>
              <span>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>IVA (21%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          {/* Warnings */}
          {hasLowStock && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-xs text-yellow-800">
                ⚠️ Algunos productos tienen stock limitado. Te recomendamos finalizar tu compra pronto.
              </p>
            </div>
          )}

          {/* Checkout Button */}
          <Link href="/checkout">
            <Button size="lg" className="w-full">
              Proceder al Checkout
            </Button>
          </Link>

          {/* Benefits */}
          <div className="space-y-2 pt-4 border-t">
            <div className="flex items-center text-xs text-muted-foreground">
              <Truck className="mr-2 h-4 w-4" />
              Envío gratis en compras mayores a $50.000
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Shield className="mr-2 h-4 w-4" />
              Garantía de hasta 12 meses
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Continue Shopping */}
      <Link href="/catalog">
        <Button variant="outline" className="w-full bg-transparent">
          Seguir Comprando
        </Button>
      </Link>
    </div>
  )
}
