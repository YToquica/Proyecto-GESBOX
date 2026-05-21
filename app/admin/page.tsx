"use client"

import { useState, useEffect } from "react"
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Dumbbell, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight,
  Plus, 
  Receipt, 
  FileText,
  UserPlus
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { toast } from "sonner"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  CartesianGrid
} from "recharts"

const revenueData = [
  { name: "Ene", total: 4200 },
  { name: "Feb", total: 5100 },
  { name: "Mar", total: 6800 },
  { name: "Abr", total: 8200 },
  { name: "May", total: 12450 },
]

const attendanceData = [
  { name: "Lunes", asistencias: 145 },
  { name: "Martes", asistencias: 160 },
  { name: "Miércoles", asistencias: 155 },
  { name: "Jueves", asistencias: 170 },
  { name: "Viernes", asistencias: 185 },
  { name: "Sábado", asistencias: 120 },
  { name: "Domingo", asistencias: 45 },
]

const recentMembers = [
  { id: 1, name: "Sofía Rodríguez", plan: "Premium", date: "Hoy, 10:30 AM", status: "Activo" },
  { id: 2, name: "Mateo Silva", plan: "Básico", date: "Ayer, 4:15 PM", status: "Activo" },
  { id: 3, name: "Valentina Gómez", plan: "Elite", date: "Ayer, 11:00 AM", status: "Pendiente" },
  { id: 4, name: "Lucas Pereyra", plan: "Premium", date: "17 de Mayo", status: "Activo" },
  { id: 5, name: "Camila Díaz", plan: "Básico", date: "16 de Mayo", status: "Vencido" },
]

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  function handleQuickAction(actionName: string) {
    toast.success(`Acción ejecutada: ${actionName}`, {
      description: "La funcionalidad se abrirá en un modal interactivo.",
    })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Hola, Administrador
          </h1>
          <p className="text-muted-foreground">
            Aquí tienes el resumen del estado actual de GESBOX hoy.
          </p>
        </div>
        <div className="text-sm font-medium text-muted-foreground bg-muted px-4 py-2 rounded-lg w-fit">
          📅 {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* KPI 1: Revenue */}
        <Card className="hover:shadow-md transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ingresos Mensuales</CardTitle>
            <div className="p-2 bg-primary/10 rounded-lg">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$12,450.00</div>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="flex items-center gap-0.5 text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <ArrowUpRight className="h-3 w-3" /> +12.5%
              </span>
              <span className="text-xs text-muted-foreground">vs mes anterior</span>
            </div>
          </CardContent>
        </Card>

        {/* KPI 2: Active Members */}
        <Card className="hover:shadow-md transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Miembros Activos</CardTitle>
            <div className="p-2 bg-secondary/10 dark:bg-secondary/40 rounded-lg">
              <Users className="h-5 w-5 text-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="flex items-center gap-0.5 text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <ArrowUpRight className="h-3 w-3" /> +4.2%
              </span>
              <span className="text-xs text-muted-foreground">vs mes anterior</span>
            </div>
          </CardContent>
        </Card>

        {/* KPI 3: Trainers */}
        <Card className="hover:shadow-md transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Entrenadores Activos</CardTitle>
            <div className="p-2 bg-secondary/10 dark:bg-secondary/40 rounded-lg">
              <Dumbbell className="h-5 w-5 text-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8 / 10</div>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                En Turno Hoy
              </span>
              <span className="text-xs text-muted-foreground">2 de descanso</span>
            </div>
          </CardContent>
        </Card>

        {/* KPI 4: Class Occupancy */}
        <Card className="hover:shadow-md transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ocupación de Clases</CardTitle>
            <div className="p-2 bg-secondary/10 dark:bg-secondary/40 rounded-lg">
              <Calendar className="h-5 w-5 text-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82%</div>
            <div className="flex flex-col gap-1.5 mt-2">
              <Progress value={82} className="h-1.5 bg-muted" />
              <span className="text-xs text-muted-foreground">Capacidad en horas pico</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Evolución de Ingresos
            </CardTitle>
            <CardDescription>Visualización mensual del total recaudado en el año</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)" }}
                    labelClassName="text-foreground font-bold" 
                  />
                  <Area type="monotone" dataKey="total" stroke="var(--primary)" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full bg-muted/20 animate-pulse rounded-lg flex items-center justify-center">Cargando gráfico...</div>
            )}
          </CardContent>
        </Card>

        {/* Attendance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Asistencia Semanal
            </CardTitle>
            <CardDescription>Número de miembros ingresados por día esta semana</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.3} />
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)" }}
                    labelClassName="text-foreground font-bold"
                  />
                  <Bar dataKey="asistencias" fill="var(--primary)" radius={[4, 4, 0, 0]} maxBarSize={45} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full bg-muted/20 animate-pulse rounded-lg flex items-center justify-center">Cargando gráfico...</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Members & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Table of Recent Members */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Miembros Registrados Recientemente</CardTitle>
            <CardDescription>Últimos 5 ingresos y registros al gimnasio</CardDescription>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  <th className="px-6 py-3.5">Nombre</th>
                  <th className="px-6 py-3.5">Plan</th>
                  <th className="px-6 py-3.5">Fecha</th>
                  <th className="px-6 py-3.5">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {recentMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-muted/10 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">{member.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{member.plan}</td>
                    <td className="px-6 py-4 text-muted-foreground">{member.date}</td>
                    <td className="px-6 py-4">
                      <Badge 
                        variant={
                          member.status === "Activo" 
                            ? "default" 
                            : member.status === "Pendiente" 
                            ? "secondary" 
                            : "destructive"
                        }
                        className={
                          member.status === "Activo" 
                            ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/15 border-transparent" 
                            : member.status === "Pendiente"
                            ? "bg-amber-500/10 text-amber-500 hover:bg-amber-500/15 border-transparent"
                            : "bg-rose-500/10 text-rose-500 hover:bg-rose-500/15 border-transparent"
                        }
                      >
                        {member.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Quick Actions Panel */}
        <Card>
          <CardHeader>
            <CardTitle>Accesos Rápidos</CardTitle>
            <CardDescription>Acciones de gestión administrativa</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <button 
              onClick={() => handleQuickAction("Registrar Miembro")}
              className="flex items-center gap-3 w-full p-3.5 text-left border border-border rounded-xl bg-card hover:bg-primary/5 hover:border-primary/30 transition-all duration-200 group"
            >
              <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <UserPlus className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Registrar Miembro</p>
                <p className="text-xs text-muted-foreground">Añadir un nuevo socio al sistema</p>
              </div>
            </button>

            <button 
              onClick={() => handleQuickAction("Cobrar Mensualidad")}
              className="flex items-center gap-3 w-full p-3.5 text-left border border-border rounded-xl bg-card hover:bg-primary/5 hover:border-primary/30 transition-all duration-200 group"
            >
              <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Receipt className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Cobrar Mensualidad</p>
                <p className="text-xs text-muted-foreground">Generar recibo de pago para miembro</p>
              </div>
            </button>

            <button 
              onClick={() => handleQuickAction("Programar Clase")}
              className="flex items-center gap-3 w-full p-3.5 text-left border border-border rounded-xl bg-card hover:bg-primary/5 hover:border-primary/30 transition-all duration-200 group"
            >
              <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Plus className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Programar Clase</p>
                <p className="text-xs text-muted-foreground">Crear horario para clase especial</p>
              </div>
            </button>

            <button 
              onClick={() => handleQuickAction("Exportar Reporte")}
              className="flex items-center gap-3 w-full p-3.5 text-left border border-border rounded-xl bg-card hover:bg-primary/5 hover:border-primary/30 transition-all duration-200 group"
            >
              <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">Exportar Reportes</p>
                <p className="text-xs text-muted-foreground">Descargar PDF de ingresos y asistencia</p>
              </div>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
