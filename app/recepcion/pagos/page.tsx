"use client"

import { useState } from "react"
import { CreditCard, DollarSign, Search, Plus, Filter, Download } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface DeskTransaction {
  id: string
  name: string
  amount: number
  date: string
  method: string
}

export default function RecepcionPagos() {
  const [deskTransactions] = useState<DeskTransaction[]>([
    { id: "RC-0120", name: "Mateo Silva", amount: 29.00, date: "Hoy, 04:15 PM", method: "Efectivo" },
    { id: "RC-0118", name: "Lucas Pereyra", amount: 49.00, date: "Ayer, 03:30 PM", method: "Tarjeta Crédito" },
    { id: "RC-0117", name: "Camila Díaz", amount: 29.00, date: "16 de Mayo", method: "Transferencia" },
  ])

  const [searchTerm, setSearchTerm] = useState("")

  const filtered = deskTransactions.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.id.includes(searchTerm)
  )

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <CreditCard className="h-7 w-7 text-primary" /> Caja de Recepción
          </h1>
          <p className="text-muted-foreground">
            Registro de cobros presenciales realizados en el mostrador del gimnasio.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Cash summary */}
        <Card className="md:col-span-1 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-primary uppercase tracking-wider">Caja Total Hoy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-extrabold text-foreground">$380.00 USD</p>
            <p className="text-xs font-medium text-muted-foreground mt-2">Arqueo de caja recomendado al cierre de turno.</p>
          </CardContent>
        </Card>

        {/* Transactions list */}
        <Card className="md:col-span-2">
          <CardHeader className="pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Pagos Registrados hoy en Turno</CardTitle>
              <CardDescription>Detalle de transacciones capturadas manualmente</CardDescription>
            </div>
            <div className="relative w-full sm:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Buscar por socio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  <th className="px-6 py-3.5">ID Recibo</th>
                  <th className="px-6 py-3.5">Socio</th>
                  <th className="px-6 py-3.5">Fecha</th>
                  <th className="px-6 py-3.5">Método</th>
                  <th className="px-6 py-3.5 text-right">Monto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-muted/10 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-muted-foreground">{t.id}</td>
                    <td className="px-6 py-4 font-semibold text-foreground">{t.name}</td>
                    <td className="px-6 py-4 text-muted-foreground text-xs">{t.date}</td>
                    <td className="px-6 py-4 text-muted-foreground text-xs">{t.method}</td>
                    <td className="px-6 py-4 text-right font-bold text-foreground">${t.amount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
