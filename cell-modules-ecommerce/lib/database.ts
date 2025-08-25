import { createClient } from "./supabase/server"

export interface Product {
  id: string
  name: string
  description: string | null
  technical_specs: any
  price: number
  original_price: number | null
  stock: number
  condition: "new" | "used" | "refurbished"
  category_id: string | null
  brand_id: string | null
  images: string[]
  is_featured: boolean
  is_active: boolean
  created_at: string
  updated_at: string
  categories?: { name: string }
  brands?: { name: string }
}

export interface Category {
  id: string
  name: string
  description: string | null
  image_url: string | null
  created_at: string
  updated_at: string
}

export interface Brand {
  id: string
  name: string
  logo_url: string | null
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  order_number: string
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_address: string
  customer_city: string
  customer_state: string
  customer_zip: string
  subtotal: number
  tax: number
  shipping: number
  total: number
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled"
  payment_method: string
  whatsapp_sent: boolean
  notes: string | null
  created_at: string
  updated_at: string
  order_items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  unit_price: number
  total_price: number
  created_at: string
  products?: Product
}

// Funciones para productos
export async function getProducts(filters?: {
  category?: string
  brand?: string
  condition?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  search?: string
  featured?: boolean
}) {
  const supabase = await createClient()

  let query = supabase
    .from("products")
    .select(`
      *,
      categories(name),
      brands(name)
    `)
    .eq("is_active", true)

  if (filters?.category) {
    query = query.eq("categories.name", filters.category)
  }

  if (filters?.brand) {
    query = query.eq("brands.name", filters.brand)
  }

  if (filters?.condition) {
    query = query.eq("condition", filters.condition)
  }

  if (filters?.minPrice) {
    query = query.gte("price", filters.minPrice)
  }

  if (filters?.maxPrice) {
    query = query.lte("price", filters.maxPrice)
  }

  if (filters?.inStock) {
    query = query.gt("stock", 0)
  }

  if (filters?.search) {
    query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
  }

  if (filters?.featured) {
    query = query.eq("is_featured", true)
  }

  const { data, error } = await query.order("created_at", { ascending: false })

  if (error) throw error
  return data as Product[]
}

export async function getProductById(id: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      categories(name),
      brands(name)
    `)
    .eq("id", id)
    .eq("is_active", true)
    .single()

  if (error) throw error
  return data as Product
}

export async function getCategories() {
  const supabase = await createClient()

  const { data, error } = await supabase.from("categories").select("*").order("name")

  if (error) throw error
  return data as Category[]
}

export async function getBrands() {
  const supabase = await createClient()

  const { data, error } = await supabase.from("brands").select("*").order("name")

  if (error) throw error
  return data as Brand[]
}

// Funciones para pedidos
export async function createOrder(
  orderData: Omit<Order, "id" | "order_number" | "created_at" | "updated_at">,
  items: Omit<OrderItem, "id" | "order_id" | "created_at">[],
) {
  const supabase = await createClient()

  // Generar número de pedido único
  const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`

  // Crear el pedido
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      ...orderData,
      order_number: orderNumber,
    })
    .select()
    .single()

  if (orderError) throw orderError

  // Crear los items del pedido
  const orderItems = items.map((item) => ({
    ...item,
    order_id: order.id,
  }))

  const { error: itemsError } = await supabase.from("order_items").insert(orderItems)

  if (itemsError) throw itemsError

  // Actualizar stock de productos
  for (const item of items) {
    await supabase.rpc("decrement_stock", {
      product_id: item.product_id,
      quantity: item.quantity,
    })
  }

  return order
}

export async function getOrders() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items(
        *,
        products(name, images)
      )
    `)
    .order("created_at", { ascending: false })

  if (error) throw error
  return data as Order[]
}

export async function updateOrderStatus(orderId: string, status: Order["status"]) {
  const supabase = await createClient()

  const { data, error } = await supabase.from("orders").update({ status }).eq("id", orderId).select().single()

  if (error) throw error
  return data as Order
}
