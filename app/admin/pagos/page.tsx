"use client"

import { useState } from "react"
import { CreditCard, Search, ArrowUpRight, ArrowDownRight, DollarSign, Download, Filter } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface Transaction {
  id: string
  name: string
  amount: number
  plan: string
  date: string
  method: string
  status: "Completado" | "Fallido" | "Reembolsado"
}

export default function AdminPagos() {
  const [transactions] = useState<Transaction[]>([
    { id: "TX-9901", name: "Sofía Rodríguez", amount: 49.00, plan: "Premium", date: "Hoy, 10:30 AM", method: "Tarjeta Crédito", status: "Completado" },
    { id: "TX-9902", name: "Mateo Silva", amount: 29.00, plan: "Básico", date: "Ayer, 4:15 PM", method: "Efectivo", status: "Completado" },
    { id: "TX-9903", name: "Lucas Pereyra", amount: 49.00, plan: "Premium", date: "17 de Mayo", method: "Transferencia", status: "Completado" },
    { id: "TX-9904", name: "Camila Díaz", amount: 29.00, plan: "Básico", date: "16 de Mayo", method: "Tarjeta Débito", status: "Fallido" },
    { id: "TX-9905", name: "Emiliano Sosa", amount: 79.00, plan: "Elite", date: "14 de Mayo", method: "Tarjeta Crédito", status: "Completado" },
    { id: "TX-9906", name: "Alejandra Ruiz", amount: 49.00, plan: "Premium", date: "12 de Mayo", method: "Tarjeta Crédito", status: "Reembolsado" },
  ])

  const [searchTerm, setSearchTerm] = useState("")

  function handleInvoiceDownload(txId: string) {
    toast.success(`Descargando factura ${txId} en formato PDF.`)
  }

  const filteredTransactions = transactions.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.id.includes(searchTerm) || 
    t.plan.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <CreditCard className="h-7 w-7 text-primary" /> Historial de Pagos
          </h1>
          <p className="text-muted-foreground">
            Monitorea los ingresos, transacciones registradas y estados de cobros.
          </p>
        </div>
      </div>

      {/* Stats summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 py-5">
            <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
              <DollarSign className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xl font-bold">$12,450.00</p>
              <p className="text-xs text-muted-foreground font-semibold">Total Recaudado (Mes)</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 py-5">
            <div className="p-3 bg-primary/10 text-primary rounded-xl">
              <ArrowUpRight className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xl font-bold">254</p>
              <p className="text-xs text-muted-foreground font-semibold">Transacciones Exitosas</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 py-5">
            <div className="p-3 bg-rose-500/10 text-rose-500 rounded-xl">
              <ArrowDownRight className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xl font-bold">4</p>
              <p className="text-xs text-muted-foreground font-semibold">Transacciones Fallidas</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction Table */}
      <Card>
        <CardHeader className="pb-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <CardTitle>Historial de Transacciones</CardTitle>
            <CardDescription>Detalle de cobros mensuales a través de pasarela y caja física</CardDescription>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Buscar transacción o socio..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="px-6 py-3.5">ID</th>
                <th className="px-6 py-3.5">Socio</th>
                <th className="px-6 py-3.5">Monto</th>
                <th className="px-6 py-3.5">Plan</th>
                <th className="px-6 py-3.5">Fecha</th>
                <th className="px-6 py-3.5">Método</th>
                <th className="px-6 py-3.5">Estado</th>
                <th className="px-6 py-3.5 text-right">Factura</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-muted/10 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-muted-foreground">{tx.id}</td>
                  <td className="px-6 py-4 font-medium text-foreground">{tx.name}</td>
                  <td className="px-6 py-4 font-bold text-foreground">${tx.amount.toFixed(2)}</td>
                  <td className="px-6 py-4 text-muted-foreground">{tx.plan}</td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">{tx.date}</td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">{tx.method}</td>
                  <td className="px-6 py-4">
                    <Badge 
                      className={`${
                        tx.status === "Completado" 
                          ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/15 border-transparent" 
                          : tx.status === "Reembolsado"
                          ? "bg-sky-500/10 text-sky-500 hover:bg-sky-500/15 border-transparent"
                          : "bg-rose-500/10 text-rose-500 hover:bg-rose-500/15 border-transparent"
                      }`}
                    >
                      {tx.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleInvoiceDownload(tx.id)}
                      className="p-1.5 hover:bg-primary/10 rounded-md text-primary transition-colors inline-flex items-center gap-1 text-xs font-bold"
                    >
                      <Download className="h-4 w-4" /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTransactions.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              No se encontraron transacciones.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
