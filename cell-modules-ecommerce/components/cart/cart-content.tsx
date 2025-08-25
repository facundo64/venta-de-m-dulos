"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CartItem } from "./cart-item"
import { CartSummary } from "./cart-summary"
import { useCartStore } from "@/lib/store"
import { ShoppingBag, ArrowLeft } from "lucide-react"

export function CartContent() {
  const { items, clearCart, getTotalItems, getTotalPrice } = useCartStore()
  const [isClearing, setIsClearing] = useState(false)

  const handleClearCart = async () => {
    setIsClearing(true)
    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 500))
    clearCart()
    setIsClearing(false)
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Tu carrito está vacío</h1>
          <p className="text-muted-foreground mb-8">
            Agrega algunos productos a tu carrito para continuar con tu compra
          </p>
          <div className="space-y-4">
            <Link href="/catalog">
              <Button size="lg" className="w-full">
                Explorar Productos
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="lg" className="w-full bg-transparent">
                Volver al Inicio
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans">Carrito de Compras</h1>
          <p className="text-muted-foreground">
            {getTotalItems()} {getTotalItems() === 1 ? "producto" : "productos"} en tu carrito
          </p>
        </div>
        <Link href="/catalog">
          <Button variant="outline" className="bg-transparent w-full sm:w-auto">
            <ArrowLeft className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Seguir Comprando</span>
            <span className="sm:hidden">Continuar</span>
          </Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Productos ({items.length})</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearCart}
                disabled={isClearing}
                className="text-destructive hover:text-destructive"
              >
                {isClearing ? "Limpiando..." : "Limpiar Carrito"}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id}>
                  <CartItem item={item} />
                  {index < items.length - 1 && <Separator className="my-4" />}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <CartSummary />
        </div>
      </div>
    </div>
  )
}
