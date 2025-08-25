"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { ProductGrid } from "./product-grid"
import { FilterSidebar } from "./filter-sidebar"
import { ProductFilters } from "./product-filters"
import { SortOptions } from "./sort-options"
import { mockProducts, categories, brands, conditions } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Filter, X } from "lucide-react"

export interface FilterState {
  category: string
  brand: string
  condition: string
  priceRange: [number, number]
  inStock: boolean
  search: string
}

export function CatalogContent() {
  const searchParams = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState<"name" | "price-asc" | "price-desc" | "newest">("name")

  const [filters, setFilters] = useState<FilterState>({
    category: searchParams.get("category") || "",
    brand: searchParams.get("brand") || "",
    condition: searchParams.get("condition") || "",
    priceRange: [0, 200000],
    inStock: searchParams.get("stock") === "true",
    search: searchParams.get("q") || "",
  })

  const filteredProducts = useMemo(() => {
    const filtered = mockProducts.filter((product) => {
      // Category filter
      if (filters.category && product.category !== filters.category) return false

      // Brand filter
      if (filters.brand && product.brand !== filters.brand) return false

      // Condition filter
      if (filters.condition && product.condition !== filters.condition) return false

      // Price range filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false

      // Stock filter
      if (filters.inStock && product.stock === 0) return false

      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase()
        const searchableText = `${product.name} ${product.brand} ${product.model} ${product.description}`.toLowerCase()
        if (!searchableText.includes(searchTerm)) return false
      }

      return true
    })

    // Sort products
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "newest":
        filtered.sort((a, b) => (a.featured ? -1 : 1))
        break
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name))
    }

    return filtered
  }, [filters, sortBy])

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({
      category: "",
      brand: "",
      condition: "",
      priceRange: [0, 200000],
      inStock: false,
      search: "",
    })
  }

  const activeFiltersCount = Object.values(filters).filter((value) => {
    if (typeof value === "string") return value !== ""
    if (typeof value === "boolean") return value
    if (Array.isArray(value)) return value[0] !== 0 || value[1] !== 200000
    return false
  }).length

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-sans mb-4">Catálogo de Productos</h1>
        <p className="text-muted-foreground font-serif">
          Encuentra los módulos y repuestos que necesitas para tus reparaciones profesionales
        </p>
      </div>

      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-6">
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="w-full justify-between bg-transparent"
        >
          <span className="flex items-center">
            <Filter className="mr-2 h-4 w-4" />
            Filtros
            {activeFiltersCount > 0 && (
              <span className="ml-2 bg-accent text-accent-foreground rounded-full px-2 py-1 text-xs">
                {activeFiltersCount}
              </span>
            )}
          </span>
          {showFilters ? <X className="h-4 w-4" /> : <Filter className="h-4 w-4" />}
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters - Desktop */}
        <div className="hidden lg:block w-80 flex-shrink-0">
          <FilterSidebar
            filters={filters}
            updateFilter={updateFilter}
            clearFilters={clearFilters}
            categories={categories}
            brands={brands}
            conditions={conditions}
          />
        </div>

        {/* Mobile Filters */}
        {showFilters && (
          <div className="lg:hidden mb-6">
            <div className="bg-card border rounded-lg p-4">
              <ProductFilters
                filters={filters}
                updateFilter={updateFilter}
                clearFilters={clearFilters}
                categories={categories}
                brands={brands}
                conditions={conditions}
              />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1">
          {/* Results Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <p className="text-sm text-muted-foreground">
                Mostrando {filteredProducts.length} de {mockProducts.length} productos
              </p>
              {activeFiltersCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="mt-2 p-0 h-auto">
                  Limpiar filtros ({activeFiltersCount})
                </Button>
              )}
            </div>
            <SortOptions sortBy={sortBy} setSortBy={setSortBy} />
          </div>

          {/* Products Grid */}
          <ProductGrid products={filteredProducts} />

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No se encontraron productos</h3>
              <p className="text-muted-foreground mb-4">Intenta ajustar los filtros o buscar con otros términos</p>
              <Button onClick={clearFilters}>Limpiar Filtros</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
