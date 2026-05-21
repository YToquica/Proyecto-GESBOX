"use client"

import { useState } from "react"
import { Calendar, Clock, CheckCircle, HelpCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface CoachClass {
  id: number
  name: string
  time: string
  room: string
  enrolled: number
  status: "Pendiente" | "Completada"
}

export default function EntrenadorClases() {
  const [classes, setClasses] = useState<CoachClass[]>([
    { id: 1, name: "CrossFit WOD", time: "07:00 AM - 08:00 AM", room: "Box CrossFit", enrolled: 16, status: "Completada" },
    { id: 2, name: "Fuerza & Acondicionamiento", time: "11:00 AM - 12:00 PM", room: "Zona de Pesas", enrolled: 8, status: "Pendiente" },
    { id: 3, name: "Calistenia Principiantes", time: "05:00 PM - 06:00 PM", room: "Estructuras Libres", enrolled: 12, status: "Pendiente" },
  ])

  function handleComplete(id: number, name: string) {
    setClasses(prev => prev.map(c => {
      if (c.id === id) {
        if (c.status === "Completada") {
          return { ...c, status: "Pendiente" }
        } else {
          toast.success(`Clase "${name}" marcada como completada.`)
          return { ...c, status: "Completada" }
        }
      }
      return c
    }))
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Calendar className="h-7 w-7 text-primary" /> Clases Dirigidas Asignadas
          </h1>
          <p className="text-muted-foreground">
            Revisa tus sesiones diarias y registra la asistencia de los inscritos.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => (
          <Card key={cls.id} className="border-border hover:border-primary/20 transition-all">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <span className="font-bold text-base text-foreground">{cls.name}</span>
                <Badge 
                  className={cls.status === "Completada" ? "bg-emerald-500/10 text-emerald-500 border-transparent" : "bg-amber-500/10 text-amber-500 border-transparent"}
                >
                  {cls.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3.5 pt-2 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span>{cls.time}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span>{cls.room}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground font-semibold bg-muted/40 p-2 rounded-lg mt-2">
                <span>👥 Miembros inscritos:</span>
                <span>{cls.enrolled} alumnos</span>
              </div>
              <button 
                onClick={() => handleComplete(cls.id, cls.name)}
                className={`w-full py-2 rounded-lg text-xs font-bold transition-all mt-1 ${
                  cls.status === "Completada" 
                    ? "bg-muted text-muted-foreground hover:bg-border" 
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {cls.status === "Completada" ? "Desmarcar clase" : "Finalizar y guardar asistencia"}
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
