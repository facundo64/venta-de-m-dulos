"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ProductsManagement } from "./products-management"
import { OrdersManagement } from "./orders-management"
import { StatsOverview } from "./stats-overview"
import { mockProducts } from "@/lib/mock-data"
import { useOrderStore } from "@/lib/store"
import { Package, ShoppingCart, TrendingUp, Users } from "lucide-react"

export function AdminDashboard() {
  const { orders } = useOrderStore()
  const [activeTab, setActiveTab] = useState("overview")

  const totalProducts = mockProducts.length
  const totalOrders = orders.length
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const lowStockProducts = mockProducts.filter((product) => product.stock < 10).length

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-sans mb-4">Panel de Administración</h1>
        <p className="text-muted-foreground font-serif">Gestiona productos, pedidos y visualiza estadísticas</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Productos</p>
                <p className="text-2xl font-bold">{totalProducts}</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Package className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Pedidos</p>
                <p className="text-2xl font-bold">{totalOrders}</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ingresos Totales</p>
                <p className="text-2xl font-bold">{formatPrice(totalRevenue)}</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Stock Bajo</p>
                <div className="flex items-center space-x-2">
                  <p className="text-2xl font-bold">{lowStockProducts}</p>
                  {lowStockProducts > 0 && <Badge variant="destructive">Alerta</Badge>}
                </div>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 h-auto">
          <TabsTrigger value="overview" className="text-xs sm:text-sm">
            <span className="hidden sm:inline">Resumen</span>
            <span className="sm:hidden">📊</span>
          </TabsTrigger>
          <TabsTrigger value="products" className="text-xs sm:text-sm">
            <span className="hidden sm:inline">Productos</span>
            <span className="sm:hidden">📦</span>
          </TabsTrigger>
          <TabsTrigger value="orders" className="text-xs sm:text-sm">
            <span className="hidden sm:inline">Pedidos</span>
            <span className="sm:hidden">🛒</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <StatsOverview />
        </TabsContent>

        <TabsContent value="products" className="mt-6">
          <ProductsManagement />
        </TabsContent>

        <TabsContent value="orders" className="mt-6">
          <OrdersManagement />
        </TabsContent>
      </Tabs>
    </div>
  )
}
