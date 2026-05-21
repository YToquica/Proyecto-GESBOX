"use client"

import { useState } from "react"
import { Calendar, Clock, Sparkles, MapPin, CheckCircle, Trash } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface GymClass {
  id: number
  name: string
  time: string
  trainer: string
  room: string
  capacity: number
  slotsLeft: number
  reserved: boolean
}

export default function ClienteClases() {
  const [classes, setClasses] = useState<GymClass[]>([
    { id: 1, name: "CrossFit WOD", time: "07:00 AM - 08:00 AM", trainer: "Carlos Gómez", room: "Box CrossFit", capacity: 20, slotsLeft: 4, reserved: false },
    { id: 2, name: "Spinning Pro", time: "06:30 PM - 07:30 PM", trainer: "Ana Martínez", room: "Salón Indoor Cycling", capacity: 15, slotsLeft: 1, reserved: false },
    { id: 3, name: "Power Yoga", time: "08:00 PM - 09:00 PM", trainer: "Laura Varela", room: "Studio Wellness", capacity: 25, slotsLeft: 12, reserved: false },
    { id: 4, name: "BodyPump", time: "09:00 AM - 10:00 AM", trainer: "Marcos Díaz", room: "Salón de Clases 1", capacity: 30, slotsLeft: 18, reserved: false },
    { id: 5, name: "Funcional HIIT", time: "07:30 PM - 08:30 PM", trainer: "Carlos Gómez", room: "Box CrossFit", capacity: 20, slotsLeft: 0, reserved: false },
  ])

  function handleReservation(id: number) {
    setClasses(prev => prev.map(c => {
      if (c.id === id) {
        if (c.reserved) {
          toast.info("Reserva cancelada para " + c.name)
          return { ...c, reserved: false, slotsLeft: c.slotsLeft + 1 }
        } else {
          if (c.slotsLeft === 0) {
            toast.error("Lo sentimos, no quedan cupos para esta clase.")
            return c
          }
          toast.success("¡Reserva confirmada para " + c.name + "!")
          return { ...c, reserved: true, slotsLeft: c.slotsLeft - 1 }
        }
      }
      return c
    }))
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Calendar className="h-7 w-7 text-primary" /> Clases Dirigidas
          </h1>
          <p className="text-muted-foreground">
            Reserva tus cupos para clases guiadas y mantén tu disciplina.
          </p>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => {
          const isSoldOut = cls.slotsLeft === 0
          return (
            <Card 
              key={cls.id} 
              className={`flex flex-col h-full border transition-all duration-200 ${
                cls.reserved 
                  ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                  : 'hover:border-muted-foreground/30 border-border bg-card'
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-lg text-foreground">{cls.name}</span>
                  {cls.reserved ? (
                    <Badge className="bg-emerald-500 text-white border-transparent text-[10px]">Reservado</Badge>
                  ) : isSoldOut ? (
                    <Badge variant="destructive" className="bg-rose-500/10 text-rose-500 border-transparent text-[10px]">Lleno</Badge>
                  ) : cls.slotsLeft <= 2 ? (
                    <Badge variant="destructive" className="bg-amber-500 text-white border-transparent text-[10px]">¡Último cupo!</Badge>
                  ) : (
                    <Badge variant="secondary" className="text-[10px]">Disponible</Badge>
                  )}
                </div>
                <CardDescription>Instructor: {cls.trainer}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-3.5 pt-2 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  <span>{cls.time}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>{cls.room}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground font-semibold bg-muted/40 p-2 rounded-lg mt-2">
                  <span>Capacidad del salón:</span>
                  <span>{cls.capacity} alumnos</span>
                </div>
              </CardContent>
              <CardFooter className="border-t border-border pt-4 bg-muted/5 flex justify-between items-center text-xs">
                <span className="font-bold text-muted-foreground">
                  {cls.slotsLeft} cupos restantes
                </span>
                <button
                  onClick={() => handleReservation(cls.id)}
                  disabled={isSoldOut && !cls.reserved}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    cls.reserved 
                      ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90' 
                      : isSoldOut 
                      ? 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                >
                  {cls.reserved ? "Cancelar Reserva" : "Reservar Clase"}
                </button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
