import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { type Category } from "@/lib/types"

interface CategoriesGridProps {
  categories: Category[];
}

export function CategoriesGrid({ categories }: CategoriesGridProps) {
  return (
    <section className="container mx-auto py-12">
      <h2 className="text-3xl font-bold text-center mb-8">Categorías</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div 
            key={category.id} 
            className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="text-xl font-semibold">{category.name}</h3>
            {/* Aquí puedes agregar más detalles de la categoría como:
                - Imagen
                - Descripción
                - Número de productos
                - etc. 
            */}
          </div>
        ))}
      </div>
    </section>
  )
}
