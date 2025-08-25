"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { CheckoutForm } from "./checkout-form"
import { OrderSummary } from "./order-summary"
import { WhatsAppCheckout } from "./whatsapp-checkout"
import { useCartStore } from "@/lib/store"
import { createOrder } from "@/lib/database"
import { generateWhatsAppMessage, sendToWhatsApp, BUSINESS_WHATSAPP } from "@/lib/whatsapp"
import { ShoppingBag } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export interface CustomerInfo {
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  postalCode: string
  notes: string
}

export function CheckoutContent() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const [step, setStep] = useState<"form" | "whatsapp" | "processing">("form")
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    notes: "",
  })

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-4">No hay productos en el carrito</h1>
          <p className="text-muted-foreground mb-8">Agrega algunos productos antes de proceder al checkout</p>
          <Link href="/catalog">
            <Button size="lg">Explorar Productos</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleFormSubmit = (info: CustomerInfo) => {
    setCustomerInfo(info)
    setStep("whatsapp")
  }

  const handleWhatsAppSubmit = async (paymentMethod: string) => {
    setStep("processing")

    try {
      const subtotal = getTotalPrice()
      const shipping = subtotal > 50000 ? 0 : 5000
      const tax = Math.round(subtotal * 0.21)
      const total = subtotal + shipping + tax

      // Create order in database
      const orderData = {
        customer_name: customerInfo.name,
        customer_email: customerInfo.email,
        customer_phone: customerInfo.phone,
        customer_address: customerInfo.address,
        customer_city: customerInfo.city,
        customer_state: customerInfo.state,
        customer_zip: customerInfo.postalCode,
        subtotal,
        tax,
        shipping,
        total,
        status: "pending" as const,
        payment_method: paymentMethod,
        whatsapp_sent: false,
        notes: customerInfo.notes || null,
      }

      const orderItems = items.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
        unit_price: item.price,
        total_price: item.price * item.quantity,
      }))

      const order = await createOrder(orderData, orderItems)

      // Generate WhatsApp message
      const whatsappData = {
        orderNumber: order.order_number,
        customerName: customerInfo.name,
        customerPhone: customerInfo.phone,
        items: items.map((item) => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          total: item.price * item.quantity,
        })),
        subtotal,
        shipping,
        tax,
        total,
        customerInfo: {
          email: customerInfo.email,
          address: customerInfo.address,
          city: customerInfo.city,
          state: customerInfo.state,
          zip: customerInfo.postalCode,
          notes: customerInfo.notes,
        },
      }

      const message = generateWhatsAppMessage(whatsappData)

      // Send to WhatsApp
      sendToWhatsApp(BUSINESS_WHATSAPP, message)

      // Clear cart and redirect
      clearCart()
      router.push(`/order-success?orderId=${order.id}&orderNumber=${order.order_number}`)
    } catch (error) {
      console.error("Error creating order:", error)
      // Handle error - you might want to show an error message
      setStep("whatsapp")
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-sans mb-4">Checkout</h1>
        <div className="flex items-center space-x-4 text-sm">
          <div className={`flex items-center ${step === "form" ? "text-accent" : "text-muted-foreground"}`}>
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${
                step === "form" ? "bg-accent text-accent-foreground" : "bg-muted"
              }`}
            >
              1
            </div>
            Información
          </div>
          <div className="w-8 h-px bg-border"></div>
          <div className={`flex items-center ${step === "whatsapp" ? "text-accent" : "text-muted-foreground"}`}>
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${
                step === "whatsapp" || step === "processing" ? "bg-accent text-accent-foreground" : "bg-muted"
              }`}
            >
              2
            </div>
            WhatsApp
          </div>
          <div className="w-8 h-px bg-border"></div>
          <div className={`flex items-center ${step === "processing" ? "text-accent" : "text-muted-foreground"}`}>
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${
                step === "processing" ? "bg-accent text-accent-foreground" : "bg-muted"
              }`}
            >
              3
            </div>
            Confirmación
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {step === "form" && <CheckoutForm onSubmit={handleFormSubmit} initialData={customerInfo} />}
          {step === "whatsapp" && <WhatsAppCheckout onSubmit={handleWhatsAppSubmit} onBack={() => setStep("form")} />}
          {step === "processing" && (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="animate-spin w-12 h-12 border-4 border-accent border-t-transparent rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold mb-2">Procesando tu pedido...</h3>
                <p className="text-muted-foreground">Creando pedido y enviando a WhatsApp...</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary />
        </div>
      </div>
    </div>
  )
}
