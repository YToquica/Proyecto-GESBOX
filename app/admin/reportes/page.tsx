"use client"

import { useState, useEffect } from "react"
import { BarChart3, TrendingUp, Users, Calendar, DollarSign, ArrowUpRight, Award } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  CartesianGrid,
  Legend
} from "recharts"

const monthlyRevenue = [
  { month: "Ene", ingresos: 4200, gastos: 2800 },
  { month: "Feb", ingresos: 5100, gastos: 3100 },
  { month: "Mar", ingresos: 6800, gastos: 3400 },
  { month: "Abr", ingresos: 8200, gastos: 3900 },
  { month: "May", ingresos: 12450, gastos: 4500 },
]

const plansDistribution = [
  { name: "Plan Básico", miembros: 420, fill: "var(--chart-3)" },
  { name: "Plan Premium", miembros: 650, fill: "var(--primary)" },
  { name: "Plan Elite", miembros: 178, fill: "var(--chart-2)" },
]

export default function AdminReportes() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <BarChart3 className="h-7 w-7 text-primary" /> Reportes & Estadísticas
          </h1>
          <p className="text-muted-foreground">
            Análisis financiero y demográfico detallado de GESBOX.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4 flex flex-row items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Utilidad Neta (Mes)</span>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent className="pb-4 px-4">
            <p className="text-xl font-bold">$7,950.00</p>
            <p className="text-[10px] text-emerald-500 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full mt-1.5 w-fit">
              +15% vs mes anterior
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4 flex flex-row items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Ticket Promedio</span>
            <Award className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent className="pb-4 px-4">
            <p className="text-xl font-bold">$42.50 / socio</p>
            <p className="text-[10px] text-muted-foreground mt-1.5">Calculado en base a planes activos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4 flex flex-row items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Retención de Clientes</span>
            <Users className="h-4 w-4 text-sky-500" />
          </CardHeader>
          <CardContent className="pb-4 px-4">
            <p className="text-xl font-bold">94.8%</p>
            <p className="text-[10px] text-emerald-500 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full mt-1.5 w-fit">
              Excelente (Meta &gt; 90%)
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1.5 pt-4 px-4 flex flex-row items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Horas Pico de Ingreso</span>
            <Calendar className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent className="pb-4 px-4">
            <p className="text-xl font-bold">06:00 PM - 08:30 PM</p>
            <p className="text-[10px] text-muted-foreground mt-1.5">Basado en check-ins de las 4 semanas</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Income vs Expenses Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" /> Balanza Financiera: Ingresos vs Gastos
            </CardTitle>
            <CardDescription>Comparativa mensual de ingresos totales contra costos de operación</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyRevenue} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#64748B" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#64748B" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)" }} />
                  <Legend />
                  <Area type="monotone" name="Ingresos" dataKey="ingresos" stroke="var(--primary)" strokeWidth={2.5} fillOpacity={1} fill="url(#colorIngresos)" />
                  <Area type="monotone" name="Gastos Operativos" dataKey="gastos" stroke="#64748B" strokeWidth={2} fillOpacity={1} fill="url(#colorGastos)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full bg-muted/20 animate-pulse rounded-lg flex items-center justify-center">Cargando gráfico...</div>
            )}
          </CardContent>
        </Card>

        {/* Plan Distribution Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" /> Distribución de Membresías
            </CardTitle>
            <CardDescription>Cantidad de miembros activos inscritos por plan</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={plansDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.3} />
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)" }} />
                  <Bar dataKey="miembros" fill="var(--primary)" radius={[4, 4, 0, 0]} maxBarSize={60} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full bg-muted/20 animate-pulse rounded-lg flex items-center justify-center">Cargando gráfico...</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
