"use client"

import { useState } from "react"
import { Dumbbell, Plus, Search, Edit2, Copy } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface RoutineTemplate {
  id: number
  name: string
  objective: string
  days: number
  creator: string
}

export default function EntrenadorRutinas() {
  const [routines] = useState<RoutineTemplate[]>([
    { id: 1, name: "Hipertrofia Glúteos y Femoral", objective: "Focalización Tren Inferior", days: 4, creator: "Coach Carlos Gómez" },
    { id: 2, name: "Full Body Metabólico", objective: "Acondicionamiento / Quema de Grasa", days: 3, creator: "Coach Ana Martínez" },
    { id: 3, name: "Fuerza Empujes/Tirones/Piernas", objective: "Fuerza General e Hipertrofia", days: 4, creator: "Coach Carlos Gómez" },
    { id: 4, name: "Smolov Jr Squat Modificado", objective: "Desarrollo Fuerza Squat", days: 3, creator: "Coach Carlos Gómez" },
  ])

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Dumbbell className="h-7 w-7 text-primary" /> Plantillas de Rutinas
          </h1>
          <p className="text-muted-foreground">
            Crea, edita y copia rutinas preestablecidas para tus alumnos.
          </p>
        </div>
        <button 
          onClick={() => toast.success("Crear nueva plantilla de rutina")}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 w-fit shadow-md shadow-primary/20 text-sm transition-all"
        >
          <Plus className="h-4 w-4" /> Nueva Plantilla
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {routines.map((r) => (
          <Card key={r.id} className="border-border hover:border-primary/20 transition-all flex flex-col h-full">
            <CardHeader className="pb-2">
              <span className="font-bold text-base text-foreground">{r.name}</span>
              <CardDescription>Objetivo: {r.objective}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-2 text-xs pt-1">
              <div className="flex justify-between items-center bg-muted/40 p-2 rounded-lg">
                <span className="text-muted-foreground">Días de entrenamiento:</span>
                <span className="font-bold text-foreground">{r.days} días / sem</span>
              </div>
              <p className="text-[10px] text-muted-foreground italic mt-2">Creador: {r.creator}</p>
            </CardContent>
            <CardFooter className="border-t border-border pt-4 bg-muted/5 flex justify-between gap-2">
              <button 
                onClick={() => toast.success("Clonar plantilla para un alumno")}
                className="flex-1 py-2 bg-secondary text-secondary-foreground font-bold rounded-lg text-xs hover:bg-secondary/90 transition-colors flex items-center justify-center gap-1"
              >
                <Copy className="h-3 w-3" /> Clonar
              </button>
              <button 
                onClick={() => toast.success("Editar estructura de rutina")}
                className="flex-1 py-2 bg-primary text-primary-foreground font-bold rounded-lg text-xs hover:bg-primary/90 transition-colors flex items-center justify-center gap-1"
              >
                <Edit2 className="h-3 w-3" /> Editar
              </button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
