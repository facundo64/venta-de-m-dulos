"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/lib/store"
import { Minus, Plus, Trash2, Eye } from "lucide-react"
import type { CartItem as CartItemType } from "@/lib/mock-data"

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore()
  const [quantity, setQuantity] = useState(item.quantity)
  const [isUpdating, setIsUpdating] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1 || newQuantity > item.stock) return

    setIsUpdating(true)
    setQuantity(newQuantity)

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 300))

    updateQuantity(item.id, newQuantity)
    setIsUpdating(false)
  }

  const handleRemove = async () => {
    setIsUpdating(true)
    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 300))
    removeItem(item.id)
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Product Image */}
      <div className="w-full sm:w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
        <img src={item.images[0] || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
      </div>

      {/* Product Info */}
      <div className="flex-1 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <div>
            <h3 className="font-semibold text-sm line-clamp-2">{item.name}</h3>
            <p className="text-xs text-muted-foreground">
              {item.brand} • {item.model}
            </p>
            <Badge variant={item.condition === "nuevo" ? "default" : "secondary"} className="text-xs mt-1">
              {item.condition.charAt(0).toUpperCase() + item.condition.slice(1)}
            </Badge>
          </div>

          <div className="text-right">
            <div className="font-bold">{formatPrice(item.price)}</div>
            {item.originalPrice && (
              <div className="text-xs text-muted-foreground line-through">{formatPrice(item.originalPrice)}</div>
            )}
          </div>
        </div>

        {/* Quantity and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1 || isUpdating}
              className="h-8 w-8 p-0"
            >
              <Minus className="h-3 w-3" />
            </Button>

            <Input
              type="number"
              min="1"
              max={item.stock}
              value={quantity}
              onChange={(e) => {
                const newQuantity = Number.parseInt(e.target.value) || 1
                setQuantity(newQuantity)
              }}
              onBlur={() => handleQuantityChange(quantity)}
              className="w-16 h-8 text-center"
              disabled={isUpdating}
            />

            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= item.stock || isUpdating}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-3 w-3" />
            </Button>

            <span className="text-xs text-muted-foreground ml-2">Stock: {item.stock}</span>
          </div>

          <div className="flex items-center space-x-2">
            <Link href={`/product/${item.id}`}>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <Eye className="h-3 w-3" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRemove}
              disabled={isUpdating}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Subtotal */}
        <div className="text-right">
          <span className="text-sm text-muted-foreground">Subtotal: </span>
          <span className="font-semibold">{formatPrice(item.price * quantity)}</span>
        </div>
      </div>
    </div>
  )
}
