"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Eye } from "lucide-react"
import { mockProducts } from "@/lib/mock-data"
import { useCartStore } from "@/lib/store"

export function FeaturedProducts() {
  const addItem = useCartStore((state) => state.addItem)
  const featuredProducts = mockProducts.filter((product) => product.featured)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold font-sans mb-4">Productos Destacados</h2>
            <p className="text-muted-foreground font-serif">Los módulos más solicitados por técnicos profesionales</p>
          </div>
          <Link href="/catalog">
            <Button variant="outline">Ver Todos</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden rounded-t-lg bg-muted/30">
                  <img
                    src={product.images[0] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.discount && (
                    <Badge className="absolute top-2 left-2 bg-destructive">-{product.discount}%</Badge>
                  )}
                  {product.stock < 10 && (
                    <Badge variant="secondary" className="absolute top-2 right-2">
                      Últimas {product.stock}
                    </Badge>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {product.brand} • {product.condition}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-lg">{formatPrice(product.price)}</div>
                      {product.originalPrice && (
                        <div className="text-xs text-muted-foreground line-through">
                          {formatPrice(product.originalPrice)}
                        </div>
                      )}
                    </div>
                    <Badge variant={product.stock > 0 ? "secondary" : "destructive"}>
                      {product.stock > 0 ? `Stock: ${product.stock}` : "Sin stock"}
                    </Badge>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link href={`/product/${product.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Eye className="mr-2 h-4 w-4" />
                        Ver
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      onClick={() => addItem(product)}
                      disabled={product.stock === 0}
                      className="flex-1"
                    >
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Agregar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
