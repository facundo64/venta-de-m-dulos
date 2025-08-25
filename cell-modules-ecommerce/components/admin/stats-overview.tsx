"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { mockProducts, categories } from "@/lib/mock-data"
import { useOrderStore } from "@/lib/store"
import { TrendingUp, AlertTriangle, Package } from "lucide-react"

export function StatsOverview() {
  const { orders } = useOrderStore()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(price)
  }

  // Category distribution
  const categoryStats = categories.map((category) => {
    const categoryProducts = mockProducts.filter((product) => product.category === category.id)
    const totalStock = categoryProducts.reduce((sum, product) => sum + product.stock, 0)
    return {
      ...category,
      count: categoryProducts.length,
      totalStock,
      percentage: (categoryProducts.length / mockProducts.length) * 100,
    }
  })

  // Low stock products
  const lowStockProducts = mockProducts.filter((product) => product.stock < 10)

  // Recent orders
  const recentOrders = orders.slice(0, 5)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Category Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Package className="mr-2 h-5 w-5" />
            Distribución por Categoría
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {categoryStats.map((category) => (
            <div key={category.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  {category.icon} {category.name}
                </span>
                <span className="text-sm text-muted-foreground">
                  {category.count} productos ({Math.round(category.percentage)}%)
                </span>
              </div>
              <Progress value={category.percentage} className="h-2" />
              <div className="text-xs text-muted-foreground">Stock total: {category.totalStock} unidades</div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Low Stock Alert */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="mr-2 h-5 w-5 text-yellow-500" />
            Productos con Stock Bajo
          </CardTitle>
        </CardHeader>
        <CardContent>
          {lowStockProducts.length === 0 ? (
            <p className="text-sm text-muted-foreground">No hay productos con stock bajo</p>
          ) : (
            <div className="space-y-3">
              {lowStockProducts.slice(0, 5).map((product) => (
                <div key={product.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium line-clamp-1">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.brand}</p>
                  </div>
                  <Badge variant={product.stock === 0 ? "destructive" : "secondary"}>
                    {product.stock === 0 ? "Sin stock" : `${product.stock} unidades`}
                  </Badge>
                </div>
              ))}
              {lowStockProducts.length > 5 && (
                <p className="text-xs text-muted-foreground">
                  Y {lowStockProducts.length - 5} productos más con stock bajo
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="mr-2 h-5 w-5" />
            Pedidos Recientes
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No hay pedidos recientes</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{order.id}</p>
                    <p className="text-xs text-muted-foreground">{order.customerInfo.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{formatPrice(order.total)}</p>
                    <Badge
                      variant={
                        order.status === "entregado"
                          ? "default"
                          : order.status === "cancelado"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Sales Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen de Ventas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between">
            <span className="text-sm">Total de Pedidos:</span>
            <span className="font-medium">{orders.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">Ingresos Totales:</span>
            <span className="font-medium">{formatPrice(orders.reduce((sum, order) => sum + order.total, 0))}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">Pedido Promedio:</span>
            <span className="font-medium">
              {orders.length > 0
                ? formatPrice(orders.reduce((sum, order) => sum + order.total, 0) / orders.length)
                : formatPrice(0)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">Productos Vendidos:</span>
            <span className="font-medium">
              {orders.reduce(
                (sum, order) => sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
                0,
              )}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
