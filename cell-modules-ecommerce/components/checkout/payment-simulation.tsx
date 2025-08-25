"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CreditCard, Banknote, ArrowLeft, Shield } from "lucide-react"

interface PaymentSimulationProps {
  onSubmit: () => void
  onBack: () => void
}

export function PaymentSimulation({ onSubmit, onBack }: PaymentSimulationProps) {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [cardData, setCardData] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <CreditCard className="mr-2 h-5 w-5" />
          Método de Pago
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Payment Methods */}
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="flex items-center space-x-2 p-4 border rounded-lg">
              <RadioGroupItem value="card" id="card" />
              <Label htmlFor="card" className="flex items-center cursor-pointer">
                <CreditCard className="mr-2 h-4 w-4" />
                Tarjeta de Crédito/Débito
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-4 border rounded-lg">
              <RadioGroupItem value="transfer" id="transfer" />
              <Label htmlFor="transfer" className="flex items-center cursor-pointer">
                <Banknote className="mr-2 h-4 w-4" />
                Transferencia Bancaria
              </Label>
            </div>
          </RadioGroup>

          {/* Card Form */}
          {paymentMethod === "card" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={cardData.number}
                  onChange={(e) => setCardData((prev) => ({ ...prev, number: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Vencimiento</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/AA"
                    value={cardData.expiry}
                    onChange={(e) => setCardData((prev) => ({ ...prev, expiry: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    value={cardData.cvv}
                    onChange={(e) => setCardData((prev) => ({ ...prev, cvv: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cardName">Nombre en la Tarjeta</Label>
                <Input
                  id="cardName"
                  placeholder="Juan Pérez"
                  value={cardData.name}
                  onChange={(e) => setCardData((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>
            </div>
          )}

          {/* Transfer Info */}
          {paymentMethod === "transfer" && (
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Datos para Transferencia</h4>
              <div className="text-sm space-y-1">
                <p>
                  <strong>Banco:</strong> Banco Nación
                </p>
                <p>
                  <strong>CBU:</strong> 0110599520000012345678
                </p>
                <p>
                  <strong>Alias:</strong> CELLPARTS.PRO
                </p>
                <p>
                  <strong>Titular:</strong> CellParts Pro S.A.
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Envía el comprobante por WhatsApp al +54 11 1234-5678
              </p>
            </div>
          )}

          {/* Security Info */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center text-green-800">
              <Shield className="mr-2 h-4 w-4" />
              <span className="text-sm font-medium">Pago Seguro</span>
            </div>
            <p className="text-xs text-green-700 mt-1">Esta es una simulación. No se procesará ningún pago real.</p>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver
            </Button>
            <Button type="submit" className="flex-1">
              Confirmar Pedido
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
