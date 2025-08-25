export interface WhatsAppOrderData {
  orderNumber: string
  customerName: string
  customerPhone: string
  items: Array<{
    name: string
    quantity: number
    price: number
    total: number
  }>
  subtotal: number
  shipping: number
  tax: number
  total: number
  customerInfo: {
    email: string
    address: string
    city: string
    state: string
    zip: string
    notes?: string
  }
}

export function generateWhatsAppMessage(orderData: WhatsAppOrderData): string {
  const { orderNumber, customerName, items, subtotal, shipping, tax, total, customerInfo } = orderData

  let message = `🛒 *NUEVO PEDIDO - ${orderNumber}*\n\n`
  message += `👤 *Cliente:* ${customerName}\n`
  message += `📧 *Email:* ${customerInfo.email}\n`
  message += `📱 *Teléfono:* ${orderData.customerPhone}\n`
  message += `📍 *Dirección:* ${customerInfo.address}, ${customerInfo.city}, ${customerInfo.state} ${customerInfo.zip}\n\n`

  message += `📦 *PRODUCTOS:*\n`
  items.forEach((item, index) => {
    message += `${index + 1}. ${item.name}\n`
    message += `   Cantidad: ${item.quantity}\n`
    message += `   Precio unitario: $${item.price.toLocaleString("es-CO")}\n`
    message += `   Subtotal: $${item.total.toLocaleString("es-CO")}\n\n`
  })

  message += `💰 *RESUMEN:*\n`
  message += `Subtotal: $${subtotal.toLocaleString("es-CO")}\n`
  message += `Envío: $${shipping.toLocaleString("es-CO")}\n`
  message += `IVA (21%): $${tax.toLocaleString("es-CO")}\n`
  message += `*TOTAL: $${total.toLocaleString("es-CO")}*\n\n`

  if (customerInfo.notes) {
    message += `📝 *Notas:* ${customerInfo.notes}\n\n`
  }

  message += `✅ Por favor confirma este pedido para proceder con la preparación.`

  return message
}

export function sendToWhatsApp(phoneNumber: string, message: string) {
  // Remove any non-numeric characters from phone number
  const cleanPhone = phoneNumber.replace(/\D/g, "")

  // Encode the message for URL
  const encodedMessage = encodeURIComponent(message)

  // Create WhatsApp URL
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`

  // Open WhatsApp in new window
  window.open(whatsappUrl, "_blank")
}

// Default WhatsApp number for the business (you can change this)
export const BUSINESS_WHATSAPP = "573001234567" // Replace with your actual WhatsApp number
