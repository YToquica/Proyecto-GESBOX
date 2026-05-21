"use client"

import { useState } from "react"
import { CreditCard, Calendar, ShieldCheck, Download, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface Payment {
  id: string
  date: string
  amount: number
  plan: string
  method: string
  status: "Pagado" | "Fallido"
}

export default function ClientePagos() {
  const [payments] = useState<Payment[]>([
    { id: "PAY-1209", date: "19 de Mayo de 2026", amount: 49.00, plan: "Plan Premium", method: "Tarjeta de Crédito ending in 4242", status: "Pagado" },
    { id: "PAY-0894", date: "19 de Abril de 2026", amount: 49.00, plan: "Plan Premium", method: "Tarjeta de Crédito ending in 4242", status: "Pagado" },
    { id: "PAY-0561", date: "19 de Marzo de 2026", amount: 49.00, plan: "Plan Premium", method: "Tarjeta de Crédito ending in 4242", status: "Pagado" },
  ])

  function handleInvoiceDownload(id: string) {
    toast.success(`Descargando comprobante de pago ${id}...`)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <CreditCard className="h-7 w-7 text-primary" /> Mis Pagos
          </h1>
          <p className="text-muted-foreground">
            Consulta tus facturas pasadas y el estado de tu suscripción actual.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Next payment card */}
        <Card className="md:col-span-1 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-primary uppercase tracking-wider">Próximo Cobro</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-3xl font-extrabold text-foreground">$49.00 USD</p>
            <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-primary" /> 19 de Junio de 2026
            </p>
          </CardContent>
          <CardFooter className="border-t border-primary/10 pt-4 flex gap-1 items-center text-[10px] text-muted-foreground bg-primary/5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" /> Cobro automático activo (Visa *4242)
          </CardFooter>
        </Card>

        {/* Payment History */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Historial de Compras</CardTitle>
            <CardDescription>Comprobantes de tus pagos mensuales</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3.5">
            {payments.map((pay) => (
              <div 
                key={pay.id}
                className="p-4 border border-border rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-foreground">{pay.plan}</span>
                    <Badge className="bg-emerald-500/10 text-emerald-500 border-transparent text-[10px]">{pay.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{pay.date} • {pay.method}</p>
                </div>
                
                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <span className="font-bold text-sm text-foreground">${pay.amount.toFixed(2)}</span>
                  <button 
                    onClick={() => handleInvoiceDownload(pay.id)}
                    className="p-1.5 hover:bg-primary/10 rounded-md text-primary font-bold text-xs flex items-center gap-1 transition-colors"
                  >
                    <Download className="h-4 w-4" /> Recibo
                  </button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
