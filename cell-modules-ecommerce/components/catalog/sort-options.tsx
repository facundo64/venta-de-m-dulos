"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface SortOptionsProps {
  sortBy: "name" | "price-asc" | "price-desc" | "newest"
  setSortBy: (value: "name" | "price-asc" | "price-desc" | "newest") => void
}

export function SortOptions({ sortBy, setSortBy }: SortOptionsProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-muted-foreground whitespace-nowrap">Ordenar por:</span>
      <Select value={sortBy} onValueChange={setSortBy}>
        <SelectTrigger className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="name">Nombre A-Z</SelectItem>
          <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
          <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
          <SelectItem value="newest">Más Populares</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
