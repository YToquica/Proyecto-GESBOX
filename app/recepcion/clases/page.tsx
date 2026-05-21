"use client"

import { useState } from "react"
import { Calendar, Clock, MapPin, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface GymClass {
  id: number
  name: string
  time: string
  trainer: string
  room: string
  enrolled: number
  capacity: number
}

export default function RecepcionClases() {
  const [classes] = useState<GymClass[]>([
    { id: 1, name: "CrossFit WOD", time: "07:00 AM - 08:00 AM", trainer: "Carlos Gómez", room: "Box CrossFit", enrolled: 16, capacity: 20 },
    { id: 2, name: "Spinning Pro", time: "06:30 PM - 07:30 PM", trainer: "Ana Martínez", room: "Salón Indoor Cycling", enrolled: 14, capacity: 15 },
    { id: 3, name: "Power Yoga", time: "08:00 PM - 09:00 PM", trainer: "Laura Varela", room: "Studio Wellness", enrolled: 13, capacity: 25 },
    { id: 4, name: "BodyPump", time: "09:00 AM - 10:00 AM", trainer: "Marcos Díaz", room: "Salón de Clases 1", enrolled: 12, capacity: 30 },
  ])

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Calendar className="h-7 w-7 text-primary" /> Clases de Hoy (Recepción)
          </h1>
          <p className="text-muted-foreground">
            Consulta los horarios y niveles de inscripción para orientar a los socios.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => {
          const isFull = cls.enrolled >= cls.capacity
          return (
            <Card key={cls.id} className="border-border hover:border-muted-foreground/30 transition-all">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-base text-foreground">{cls.name}</span>
                  {isFull ? (
                    <Badge variant="destructive" className="bg-rose-500/10 text-rose-500 border-transparent text-[10px]">Lleno</Badge>
                  ) : (
                    <Badge className="bg-emerald-500/10 text-emerald-500 border-transparent text-[10px]">Cupos Libres</Badge>
                  )}
                </div>
                <CardDescription>Instructor: {cls.trainer}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-2 text-xs">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  <span>{cls.time}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span>{cls.room}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground font-semibold bg-muted/40 p-2 rounded-lg mt-2">
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5 text-primary" /> Inscritos:</span>
                  <span>{cls.enrolled} / {cls.capacity}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
