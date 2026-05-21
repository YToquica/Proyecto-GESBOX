"use client"

import { useState } from "react"
import { Users, Search, Plus, Filter, MessageSquare, Dumbbell } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface Student {
  id: number
  name: string
  goal: string
  activeRoutine: string
  compliance: number
  lastActive: string
}

export default function EntrenadorClientes() {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: "Sofía Rodríguez", goal: "Hipertrofia Glúteos", activeRoutine: "Pierna - Enfoque Cuádriceps", compliance: 90, lastActive: "Hoy" },
    { id: 2, name: "Mateo Silva", goal: "Pérdida de Grasa", activeRoutine: "Full Body Metabólico", compliance: 75, lastActive: "Ayer" },
    { id: 3, name: "Lucas Pereyra", goal: "Acondicionamiento Físico", activeRoutine: "Fuerza Empujes/Tirones", compliance: 50, lastActive: "Hace 3 días" },
    { id: 4, name: "María Ortega", goal: "Fuerza Máxima (Powerlifting)", activeRoutine: "Smolov Jr Squat", compliance: 98, lastActive: "Hoy" },
  ])

  const [searchTerm, setSearchTerm] = useState("")

  const filtered = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.goal.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Users className="h-7 w-7 text-primary" /> Alumnos Asignados
          </h1>
          <p className="text-muted-foreground">
            Administra tus entrenados, sus planificaciones y el cumplimiento de sus objetivos.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Listado de Alumnos</CardTitle>
            <CardDescription>Consulta el progreso y las rutinas activas de tus asesorados</CardDescription>
          </div>
          <div className="relative w-full sm:w-60">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Buscar alumno..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="px-6 py-3.5">Nombre</th>
                <th className="px-6 py-3.5">Objetivo</th>
                <th className="px-6 py-3.5">Rutina Activa</th>
                <th className="px-6 py-3.5">Último Ingreso</th>
                <th className="px-6 py-3.5">Cumplimiento</th>
                <th className="px-6 py-3.5 text-right">Contacto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-muted/10 transition-colors">
                  <td className="px-6 py-4 font-semibold text-foreground">{s.name}</td>
                  <td className="px-6 py-4 text-xs font-medium text-muted-foreground">{s.goal}</td>
                  <td className="px-6 py-4 text-xs font-medium">{s.activeRoutine}</td>
                  <td className="px-6 py-4 text-xs text-muted-foreground">{s.lastActive}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-muted h-1.5 rounded-full overflow-hidden">
                        <div className="bg-primary h-full" style={{ width: `${s.compliance}%` }}></div>
                      </div>
                      <span className="text-xs font-bold">{s.compliance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => toast.info(`Abriendo chat interno con ${s.name}...`)}
                      className="p-1.5 hover:bg-primary/10 rounded-md text-primary transition-colors"
                      title="Enviar mensaje"
                    >
                      <MessageSquare className="h-4 w-4" />
                    </button>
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
