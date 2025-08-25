"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Eye, Heart } from "lucide-react"
import { useCartStore } from "@/lib/store"
import type { Product } from "@/lib/mock-data"

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  const addItem = useCartStore((state) => state.addItem)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="group hover:shadow-lg transition-all duration-300">
          <CardContent className="p-0">
            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden rounded-t-lg bg-muted/30">
              <img
                src={product.images[0] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Badges */}
              <div className="absolute top-2 left-2 flex flex-col gap-1">
                {product.discount && <Badge className="bg-destructive">-{product.discount}%</Badge>}
                {product.featured && <Badge variant="secondary">Destacado</Badge>}
              </div>

              <div className="absolute top-2 right-2">
                {product.stock < 10 && product.stock > 0 && <Badge variant="secondary">Últimas {product.stock}</Badge>}
                {product.stock === 0 && <Badge variant="destructive">Sin stock</Badge>}
              </div>

              {/* Quick Actions */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Link href={`/product/${product.id}`}>
                  <Button size="sm" variant="secondary">
                    <Eye className="h-4 w-4" />
                  </Button>
                </Link>
                <Button size="sm" variant="secondary">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-accent transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {product.brand} • {product.model}
                </p>
              </div>

              {/* Condition */}
              <div className="flex items-center justify-between">
                <Badge variant={product.condition === "nuevo" ? "default" : "secondary"} className="text-xs">
                  {product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}
                </Badge>
                <span className="text-xs text-muted-foreground">Stock: {product.stock}</span>
              </div>

              {/* Price */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-lg">{formatPrice(product.price)}</div>
                  {product.originalPrice && (
                    <div className="text-xs text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}
                    </div>
                  )}
                </div>
              </div>

              {/* Specifications Preview */}
              <div className="text-xs text-muted-foreground">
                {Object.entries(product.specifications)
                  .slice(0, 2)
                  .map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span>{key}:</span>
                      <span>{value}</span>
                    </div>
                  ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Link href={`/product/${product.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Detalles
                  </Button>
                </Link>
                <Button size="sm" onClick={() => addItem(product)} disabled={product.stock === 0} className="flex-1">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  {product.stock === 0 ? "Sin Stock" : "Agregar"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
