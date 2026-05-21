"use client"

import { useState } from "react"
import { 
  UserCheck, 
  Search, 
  CreditCard, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Users, 
  DollarSign,
  UserX,
  UserPlus
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface Member {
  id: string
  name: string
  email: string
  plan: string
  status: "Activo" | "Vencido" | "Pendiente"
  debt?: number
}

interface CheckInLog {
  id: number
  name: string
  time: string
  status: "Activo" | "Vencido" | "Pendiente"
}

export default function RecepcionDashboard() {
  // Members List Mock database
  const [members, setMembers] = useState<Member[]>([
    { id: "1001", name: "Sofía Rodríguez", email: "sofia@email.com", plan: "Premium", status: "Activo" },
    { id: "1002", name: "Mateo Silva", email: "mateo@email.com", plan: "Básico", status: "Activo" },
    { id: "1003", name: "Valentina Gómez", email: "valentina@email.com", plan: "Elite", status: "Pendiente" },
    { id: "1004", name: "Lucas Pereyra", email: "lucas@email.com", plan: "Premium", status: "Activo" },
    { id: "1005", name: "Camila Díaz", email: "camila@email.com", plan: "Básico", status: "Vencido", debt: 29.00 },
    { id: "1006", name: "Juan Pérez", email: "juan@email.com", plan: "Premium", status: "Vencido", debt: 49.00 },
  ])

  const [checkInLogs, setCheckInLogs] = useState<CheckInLog[]>([
    { id: 1, name: "Sofía Rodríguez", time: "05:14 PM", status: "Activo" },
    { id: 2, name: "Lucas Pereyra", time: "04:55 PM", status: "Activo" },
    { id: 3, name: "Mateo Silva", time: "04:30 PM", status: "Activo" },
    { id: 4, name: "Camila Díaz", time: "02:15 PM", status: "Vencido" },
  ])

  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Member[]>([])
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)
  
  // Payment Flow State
  const [paymentAmount, setPaymentAmount] = useState<number>(0)
  const [paymentMethod, setPaymentMethod] = useState("Efectivo")

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setSearchQuery(value)
    if (value.trim().length > 0) {
      const filtered = members.filter(m => 
        m.name.toLowerCase().includes(value.toLowerCase()) || 
        m.id.includes(value) || 
        m.email.toLowerCase().includes(value.toLowerCase())
      )
      setSearchResults(filtered)
    } else {
      setSearchResults([])
    }
  }

  function handleSelectMember(member: Member) {
    setSelectedMember(member)
    setPaymentAmount(member.debt || 0)
    setSearchQuery("")
    setSearchResults([])
  }

  function handleCheckIn(member: Member) {
    if (member.status === "Vencido") {
      toast.error(`Acceso Denegado a ${member.name}`, {
        description: `Membresía vencida. Deuda pendiente de $${member.debt}.00`
      })
      
      // Add to logs as failed
      setCheckInLogs(prev => [
        { id: Date.now(), name: member.name, time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }), status: "Vencido" },
        ...prev
      ])
    } else if (member.status === "Pendiente") {
      toast.warning(`Membresía Pendiente: ${member.name}`, {
        description: `El usuario no ha activado su plan.`
      })
    } else {
      toast.success(`Acceso Concedido: ${member.name}`, {
        description: `Ingresó correctamente a las ${new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}.`
      })

      // Add to logs as active
      setCheckInLogs(prev => [
        { id: Date.now(), name: member.name, time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }), status: "Activo" },
        ...prev
      ])
    }
  }

  function handleProcessPayment(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedMember) return

    // Update member database state
    setMembers(prev => prev.map(m => {
      if (m.id === selectedMember.id) {
        return { ...m, status: "Activo", debt: 0 }
      }
      return m
    }))

    toast.success(`Pago Procesado con éxito`, {
      description: `Se cobraron $${paymentAmount}.00 por el plan ${selectedMember.plan} vía ${paymentMethod}. Membresía activada.`
    })

    // Update selected member view state
    setSelectedMember(prev => prev ? { ...prev, status: "Activo", debt: 0 } : null)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Control de Recepción
          </h1>
          <p className="text-muted-foreground">
            Gestión rápida de check-in, búsqueda de socios y recepción de pagos.
          </p>
        </div>
        <div className="text-sm font-medium text-muted-foreground bg-muted px-4 py-2 rounded-lg w-fit">
          Caja Abierta • Operador de Recepción
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 py-6">
            <div className="p-3.5 bg-emerald-500/10 text-emerald-500 rounded-xl">
              <UserCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">148</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Check-ins Hoy</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 py-6">
            <div className="p-3.5 bg-primary/10 text-primary rounded-xl">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">1,248</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Socios Totales</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 py-6">
            <div className="p-3.5 bg-amber-500/10 text-amber-500 rounded-xl">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">$380.00</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Caja Recaudada Hoy</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Checkin Search & Verification */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Search Panel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Buscador de Miembros</CardTitle>
            <CardDescription>Busca por Nombre, Email o ID para validar ingreso o registrar pago</CardDescription>
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Escribe ID (ej: 1005) o Nombre..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-9 pr-4 py-2.5 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />

              {/* Autocomplete Results Box */}
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-card border border-border rounded-lg shadow-xl z-50 divide-y divide-border overflow-hidden max-h-60 overflow-y-auto">
                  {searchResults.map((m) => (
                    <div 
                      key={m.id}
                      onClick={() => handleSelectMember(m)}
                      className="p-3 hover:bg-primary/5 cursor-pointer flex justify-between items-center transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-foreground">{m.name}</p>
                        <p className="text-xs text-muted-foreground">ID: #{m.id} • {m.email}</p>
                      </div>
                      <Badge 
                        variant={m.status === "Activo" ? "default" : m.status === "Pendiente" ? "secondary" : "destructive"}
                        className={
                          m.status === "Activo" 
                            ? "bg-emerald-500/10 text-emerald-500 border-transparent text-[10px]" 
                            : m.status === "Pendiente"
                            ? "bg-amber-500/10 text-amber-500 border-transparent text-[10px]"
                            : "bg-rose-500/10 text-rose-500 border-transparent text-[10px]"
                        }
                      >
                        {m.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {selectedMember ? (
              <div className="space-y-4 animate-fade-in">
                {/* Access Verification Screen */}
                <div className={`p-6 rounded-2xl border text-center flex flex-col items-center justify-center gap-4 ${
                  selectedMember.status === "Activo" 
                    ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400" 
                    : selectedMember.status === "Pendiente"
                    ? "border-amber-500/20 bg-amber-500/5 text-amber-700 dark:text-amber-400"
                    : "border-rose-500/20 bg-rose-500/5 text-rose-700 dark:text-rose-400"
                }`}>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background border shadow-sm">
                    {selectedMember.status === "Activo" ? (
                      <CheckCircle className="h-10 w-10 text-emerald-500" />
                    ) : selectedMember.status === "Pendiente" ? (
                      <AlertTriangle className="h-10 w-10 text-amber-500" />
                    ) : (
                      <UserX className="h-10 w-10 text-rose-500" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{selectedMember.name}</h3>
                    <p className="text-xs text-muted-foreground">ID: #{selectedMember.id} • Plan: {selectedMember.plan}</p>
                  </div>

                  <div className="my-2">
                    <p className="text-sm font-extrabold uppercase tracking-widest">
                      {selectedMember.status === "Activo" ? "ACCESO CONCEDIDO" : selectedMember.status === "Pendiente" ? "MEMBRESÍA PENDIENTE" : "ACCESO DENEGADO"}
                    </p>
                    {selectedMember.debt && selectedMember.debt > 0 && (
                      <p className="text-xs font-semibold text-rose-500 mt-1">Deuda pendiente: ${selectedMember.debt}.00</p>
                    )}
                  </div>

                  <div className="flex gap-2 w-full max-w-xs mt-2">
                    <button 
                      onClick={() => handleCheckIn(selectedMember)}
                      className="flex-1 py-2 px-4 bg-foreground text-background font-bold rounded-lg text-xs hover:opacity-90 transition-opacity"
                    >
                      Registrar Entrada
                    </button>
                    {selectedMember.status === "Vencido" && (
                      <button 
                        onClick={() => toast.info("Por favor completa el formulario de pago a la derecha.")}
                        className="flex-1 py-2 px-4 bg-primary text-primary-foreground font-bold rounded-lg text-xs hover:bg-primary/90 transition-colors"
                      >
                        Pagar Deuda
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs text-muted-foreground p-1.5">
                  <span>Membresía activa en base de datos.</span>
                  <button 
                    onClick={() => setSelectedMember(null)}
                    className="text-primary hover:underline font-bold"
                  >
                    Cerrar Ficha
                  </button>
                </div>
              </div>
            ) : (
              <div className="border border-dashed border-border rounded-2xl p-12 text-center text-muted-foreground flex flex-col items-center justify-center gap-3">
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <UserCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Sin miembro seleccionado</p>
                  <p className="text-xs">Busca un usuario arriba para validar su acceso o procesar pagos.</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Payment Sidepanel */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Cobro de Membresía
            </CardTitle>
            <CardDescription>Registrar pago manual en caja</CardDescription>
          </CardHeader>
          <CardContent>
            {selectedMember ? (
              <form onSubmit={handleProcessPayment} className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Miembro</label>
                  <p className="text-sm font-semibold text-foreground p-2.5 bg-muted rounded-lg border border-border">{selectedMember.name}</p>
                </div>

                <div>
                  <label htmlFor="amount" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Monto a Cobrar ($)</label>
                  <input 
                    id="amount"
                    type="number" 
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="Monto"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="method" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Método de Pago</label>
                  <select 
                    id="method"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="Efectivo">Efectivo</option>
                    <option value="Tarjeta Débito/Crédito">Tarjeta Débito/Crédito</option>
                    <option value="Transferencia Bancaria">Transferencia Bancaria</option>
                  </select>
                </div>

                <button 
                  type="submit"
                  className="w-full py-2.5 px-4 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary/90 transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-1.5"
                >
                  <CreditCard className="h-4 w-4" /> Registrar Pago
                </button>
              </form>
            ) : (
              <div className="text-center py-12 text-xs text-muted-foreground">
                Busca y selecciona un miembro para habilitar el formulario de cobro.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Log */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Check-ins Recientes
          </CardTitle>
          <CardDescription>Registro cronológico del ingreso de hoy</CardDescription>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full min-w-[400px]">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="px-6 py-3.5">Nombre</th>
                <th className="px-6 py-3.5">Hora</th>
                <th className="px-6 py-3.5">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {checkInLogs.map((log) => (
                <tr key={log.id} className="hover:bg-muted/10 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-foreground">{log.name}</td>
                  <td className="px-6 py-3.5 text-muted-foreground">{log.time}</td>
                  <td className="px-6 py-3.5">
                    <Badge 
                      variant={log.status === "Activo" ? "default" : "destructive"}
                      className={
                        log.status === "Activo" 
                          ? "bg-emerald-500/10 text-emerald-500 border-transparent text-[10px]" 
                          : "bg-rose-500/10 text-rose-500 border-transparent text-[10px]"
                      }
                    >
                      {log.status === "Activo" ? "Exitoso" : "Rechazado"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
