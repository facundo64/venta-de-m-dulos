import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProductFilters } from "./product-filters"
import type { FilterState } from "./catalog-content"

interface FilterSidebarProps {
  filters: FilterState
  updateFilter: (key: keyof FilterState, value: any) => void
  clearFilters: () => void
  categories: Array<{ id: string; name: string; icon: string }>
  brands: string[]
  conditions: Array<{ id: string; name: string }>
}

export function FilterSidebar({
  filters,
  updateFilter,
  clearFilters,
  categories,
  brands,
  conditions,
}: FilterSidebarProps) {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="text-lg">Filtros</CardTitle>
      </CardHeader>
      <CardContent>
        <ProductFilters
          filters={filters}
          updateFilter={updateFilter}
          clearFilters={clearFilters}
          categories={categories}
          brands={brands}
          conditions={conditions}
        />
      </CardContent>
    </Card>
  )
}
