"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ProductForm } from "./product-form"
import { mockProducts } from "@/lib/mock-data"
import { Plus, Search, Edit, Trash2, Package } from "lucide-react"

export function ProductsManagement() {
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [products, setProducts] = useState(mockProducts)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.model.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddProduct = (productData: any) => {
    const newProduct = {
      ...productData,
      id: `${Date.now()}`,
      images: ["/placeholder.svg"],
    }
    setProducts([...products, newProduct])
    setShowForm(false)
  }

  const handleEditProduct = (productData: any) => {
    setProducts(products.map((p) => (p.id === editingProduct.id ? { ...productData, id: editingProduct.id } : p)))
    setEditingProduct(null)
    setShowForm(false)
  }

  const handleDeleteProduct = (productId: string) => {
    if (confirm("¿Estás seguro de que quieres eliminar este producto?")) {
      setProducts(products.filter((p) => p.id !== productId))
    }
  }

  const updateStock = (productId: string, newStock: number) => {
    setProducts(products.map((p) => (p.id === productId ? { ...p, stock: Math.max(0, newStock) } : p)))
  }

  if (showForm) {
    return (
      <ProductForm
        product={editingProduct}
        onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
        onCancel={() => {
          setShowForm(false)
          setEditingProduct(null)
        }}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Gestión de Productos</h2>
          <p className="text-muted-foreground">Administra tu inventario de módulos y repuestos</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Agregar Producto
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Buscar productos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="group hover:shadow-lg transition-all duration-300">
            <CardContent className="p-0">
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden rounded-t-lg bg-muted/30">
                <img
                  src={product.images[0] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.featured && <Badge className="absolute top-2 left-2 bg-accent">Destacado</Badge>}
                <Badge
                  variant={product.stock > 10 ? "default" : product.stock > 0 ? "secondary" : "destructive"}
                  className="absolute top-2 right-2"
                >
                  Stock: {product.stock}
                </Badge>
              </div>

              {/* Product Info */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-sm line-clamp-2">{product.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {product.brand} • {product.model}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="font-bold">{formatPrice(product.price)}</div>
                  <Badge variant={product.condition === "nuevo" ? "default" : "secondary"}>{product.condition}</Badge>
                </div>

                {/* Stock Management */}
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateStock(product.id, product.stock - 1)}
                    disabled={product.stock === 0}
                    className="h-8 w-8 p-0"
                  >
                    -
                  </Button>
                  <span className="text-sm font-medium min-w-[60px] text-center">Stock: {product.stock}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateStock(product.id, product.stock + 1)}
                    className="h-8 w-8 p-0"
                  >
                    +
                  </Button>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditingProduct(product)
                      setShowForm(true)
                    }}
                    className="flex-1 bg-transparent"
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteProduct(product.id)}
                    className="flex-1 text-destructive hover:text-destructive bg-transparent"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Eliminar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No se encontraron productos</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery ? "Intenta con otros términos de búsqueda" : "Comienza agregando tu primer producto"}
          </p>
          {!searchQuery && (
            <Button onClick={() => setShowForm(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Agregar Producto
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
