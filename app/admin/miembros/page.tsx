"use client"

import { useState } from "react"
import { Users, Search, Plus, Filter, Edit, Trash, Check, X, ShieldAlert } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface Member {
  id: string
  name: string
  email: string
  phone: string
  plan: string
  status: "Activo" | "Vencido" | "Pendiente"
  registered: string
}

export default function AdminMiembros() {
  const [members, setMembers] = useState<Member[]>([
    { id: "1001", name: "Sofía Rodríguez", email: "sofia@email.com", phone: "+54 11 4455-8899", plan: "Premium", status: "Activo", registered: "12/Ene/2026" },
    { id: "1002", name: "Mateo Silva", email: "mateo@email.com", phone: "+54 11 3322-1100", plan: "Básico", status: "Activo", registered: "04/Feb/2026" },
    { id: "1003", name: "Valentina Gómez", email: "valentina@email.com", phone: "+54 11 5566-7788", plan: "Elite", status: "Pendiente", registered: "18/May/2026" },
    { id: "1004", name: "Lucas Pereyra", email: "lucas@email.com", phone: "+54 11 9900-1122", plan: "Premium", status: "Activo", registered: "01/Mar/2026" },
    { id: "1005", name: "Camila Díaz", email: "camila@email.com", phone: "+54 11 7788-9900", plan: "Básico", status: "Vencido", registered: "10/Nov/2025" },
    { id: "1006", name: "Juan Pérez", email: "juan@email.com", phone: "+54 11 2233-4455", plan: "Premium", status: "Vencido", registered: "15/Dic/2025" },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("todos")

  function handleDelete(id: string, name: string) {
    if (confirm(`¿Estás seguro de que deseas eliminar a ${name}?`)) {
      setMembers(prev => prev.filter(m => m.id !== id))
      toast.success(`Miembro ${name} eliminado con éxito.`)
    }
  }

  function handleStatusToggle(id: string) {
    setMembers(prev => prev.map(m => {
      if (m.id === id) {
        const nextStatus: Record<string, "Activo" | "Vencido" | "Pendiente"> = {
          "Activo": "Vencido",
          "Vencido": "Activo",
          "Pendiente": "Activo"
        }
        const updatedStatus = nextStatus[m.status]
        toast.info(`Estado de ${m.name} cambiado a ${updatedStatus}`)
        return { ...m, status: updatedStatus }
      }
      return m
    }))
  }

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.id.includes(searchTerm)
    const matchesFilter = statusFilter === "todos" || m.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Users className="h-7 w-7 text-primary" /> Gestión de Miembros
          </h1>
          <p className="text-muted-foreground">
            Visualiza, edita y registra a todos los miembros de GESBOX.
          </p>
        </div>
        <button 
          onClick={() => toast.success("Abre formulario de registro de miembro")}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 w-fit shadow-md shadow-primary/20 text-sm transition-all"
        >
          <Plus className="h-4 w-4" /> Agregar Miembro
        </button>
      </div>

      <Card>
        <CardHeader className="pb-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <CardTitle>Listado General de Socios</CardTitle>
            <CardDescription>Visualiza los detalles, planes de entrenamiento y estados de facturación</CardDescription>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Buscar socio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            {/* Filter Select */}
            <div className="relative">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-3 pr-8 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none min-w-[130px]"
              >
                <option value="todos">Todos los estados</option>
                <option value="activo">Activo</option>
                <option value="vencido">Vencido</option>
                <option value="pendiente">Pendiente</option>
              </select>
              <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="px-6 py-3.5">ID</th>
                <th className="px-6 py-3.5">Nombre</th>
                <th className="px-6 py-3.5">Contacto</th>
                <th className="px-6 py-3.5">Plan</th>
                <th className="px-6 py-3.5">Registro</th>
                <th className="px-6 py-3.5">Estado</th>
                <th className="px-6 py-3.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-muted/10 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-muted-foreground">#{member.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-foreground">{member.name}</p>
                  </td>
                  <td className="px-6 py-4 text-xs">
                    <p className="text-foreground">{member.email}</p>
                    <p className="text-muted-foreground">{member.phone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium">{member.plan}</span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-xs">{member.registered}</td>
                  <td className="px-6 py-4">
                    <Badge 
                      onClick={() => handleStatusToggle(member.id)}
                      className={`cursor-pointer ${
                        member.status === "Activo" 
                          ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/15 border-transparent" 
                          : member.status === "Pendiente"
                          ? "bg-amber-500/10 text-amber-500 hover:bg-amber-500/15 border-transparent"
                          : "bg-rose-500/10 text-rose-500 hover:bg-rose-500/15 border-transparent"
                      }`}
                    >
                      {member.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => toast.success(`Editar miembro ${member.name}`)}
                        className="p-1.5 hover:bg-muted rounded-md text-muted-foreground hover:text-foreground transition-colors"
                        title="Editar socio"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(member.id, member.name)}
                        className="p-1.5 hover:bg-rose-500/10 rounded-md text-muted-foreground hover:text-rose-500 transition-colors"
                        title="Eliminar socio"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredMembers.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              No se encontraron socios que coincidan con la búsqueda.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
