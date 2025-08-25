"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { MessageCircle, CreditCard, Banknote, ArrowLeft } from "lucide-react"

interface WhatsAppCheckoutProps {
  onSubmit: (paymentMethod: string) => void
  onBack: () => void
}

export function WhatsAppCheckout({ onSubmit, onBack }: WhatsAppCheckoutProps) {
  const [paymentMethod, setPaymentMethod] = useState("transferencia")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await onSubmit(paymentMethod)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-green-600" />
          Finalizar Pedido por WhatsApp
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 mb-2">¿Cómo funciona?</h3>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Tu pedido se enviará directamente a nuestro WhatsApp</li>
              <li>• Confirmaremos disponibilidad y coordinaremos el pago</li>
              <li>• Te notificaremos cuando esté listo para envío</li>
            </ul>
          </div>

          <div>
            <Label className="text-base font-semibold mb-4 block">Método de Pago Preferido</Label>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="transferencia" id="transferencia" />
                <Label htmlFor="transferencia" className="flex items-center gap-2 cursor-pointer">
                  <Banknote className="w-4 h-4" />
                  Transferencia Bancaria
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="efectivo" id="efectivo" />
                <Label htmlFor="efectivo" className="flex items-center gap-2 cursor-pointer">
                  <Banknote className="w-4 h-4" />
                  Efectivo (Contraentrega)
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="tarjeta" id="tarjeta" />
                <Label htmlFor="tarjeta" className="flex items-center gap-2 cursor-pointer">
                  <CreditCard className="w-4 h-4" />
                  Tarjeta de Crédito/Débito
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-700">
              <strong>Nota:</strong> Al hacer clic en "Enviar Pedido", se abrirá WhatsApp con todos los detalles de tu
              compra. Nuestro equipo te contactará para confirmar y coordinar el pago y envío.
            </p>
          </div>

          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1 bg-green-600 hover:bg-green-700">
              {isLoading ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Enviando...
                </>
              ) : (
                <>
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Enviar Pedido
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
