"use client"

import { useState } from "react"
import { UserCheck, Search, AlertTriangle, CheckCircle, Clock, UserX, Scan } from "lucide-react"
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

export default function RecepcionCheckIn() {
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
  ])

  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Member[]>([])
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)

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
    setSearchQuery("")
    setSearchResults([])
  }

  function handleCheckIn(member: Member) {
    if (member.status === "Vencido") {
      toast.error(`Acceso Denegado: ${member.name}`, {
        description: `Deuda de $${member.debt}.00`
      })
      setCheckInLogs(prev => [
        { id: Date.now(), name: member.name, time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }), status: "Vencido" },
        ...prev
      ])
    } else {
      toast.success(`Acceso Concedido: ${member.name}`)
      setCheckInLogs(prev => [
        { id: Date.now(), name: member.name, time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }), status: "Activo" },
        ...prev
      ])
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Scan className="h-7 w-7 text-primary" /> Módulo de Check-in
          </h1>
          <p className="text-muted-foreground">
            Búsqueda directa y validación de entrada física.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Verification Card */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Buscador de Ingresos</CardTitle>
            <CardDescription>Escribe el ID, nombre o correo del socio para registrar el acceso</CardDescription>
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Escribe ID (ej: 1001) o Nombre..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-9 pr-4 py-2.5 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />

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
                        variant={m.status === "Activo" ? "default" : "destructive"}
                        className={m.status === "Activo" ? "bg-emerald-500/10 text-emerald-500 border-transparent text-[10px]" : "bg-rose-500/10 text-rose-500 border-transparent text-[10px]"}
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
                <div className={`p-6 rounded-2xl border text-center flex flex-col items-center justify-center gap-4 ${
                  selectedMember.status === "Activo" 
                    ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400" 
                    : "border-rose-500/20 bg-rose-500/5 text-rose-700 dark:text-rose-400"
                }`}>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background border shadow-sm">
                    {selectedMember.status === "Activo" ? (
                      <CheckCircle className="h-10 w-10 text-emerald-500" />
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
                      {selectedMember.status === "Activo" ? "ACCESO CONCEDIDO" : "ACCESO DENEGADO"}
                    </p>
                    {selectedMember.debt && selectedMember.debt > 0 && (
                      <p className="text-xs font-semibold text-rose-500 mt-1">Deuda pendiente: ${selectedMember.debt}.00</p>
                    )}
                  </div>

                  <button 
                    onClick={() => handleCheckIn(selectedMember)}
                    className="w-full max-w-xs py-2 px-4 bg-foreground text-background font-bold rounded-lg text-xs hover:opacity-90 transition-opacity"
                  >
                    Registrar Entrada
                  </button>
                </div>
                <div className="text-right text-xs">
                  <button 
                    onClick={() => setSelectedMember(null)}
                    className="text-primary hover:underline font-bold"
                  >
                    Limpiar Selección
                  </button>
                </div>
              </div>
            ) : (
              <div className="border border-dashed border-border rounded-2xl p-16 text-center text-muted-foreground flex flex-col items-center justify-center gap-3">
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <Scan className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Escáner Listo</p>
                  <p className="text-xs">Usa el buscador para emular el escaneo de código QR de un socio.</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Checkin Logs Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Asistencia Hoy
            </CardTitle>
            <CardDescription>Últimos accesos registrados</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {checkInLogs.map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 border border-border rounded-xl bg-card">
                <div>
                  <p className="text-sm font-semibold">{log.name}</p>
                  <p className="text-[10px] text-muted-foreground font-semibold flex items-center gap-0.5">
                    🕒 {log.time}
                  </p>
                </div>
                <Badge 
                  className={log.status === "Activo" ? "bg-emerald-500/10 text-emerald-500 border-transparent text-[10px]" : "bg-rose-500/10 text-rose-500 border-transparent text-[10px]"}
                >
                  {log.status === "Activo" ? "Concedido" : "Denegado"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
