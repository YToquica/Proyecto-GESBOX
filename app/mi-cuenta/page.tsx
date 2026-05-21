"use client"

import { useState } from "react"
import { 
  QrCode, 
  Dumbbell, 
  Calendar, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Flame,
  Award,
  Sparkles,
  TrendingUp
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { toast } from "sonner"

interface Exercise {
  id: number
  name: string
  sets: string
  reps: string
  done: boolean
}

interface GymClass {
  id: number
  name: string
  time: string
  trainer: string
  capacity: number
  slotsLeft: number
  reserved: boolean
}

export default function ClienteDashboard() {
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: 1, name: "Sentadillas con Barra", sets: "4", reps: "10-12", done: false },
    { id: 2, name: "Prensa de Piernas", sets: "3", reps: "12", done: false },
    { id: 3, name: "Extensiones de Cuádriceps", sets: "3", reps: "15", done: false },
    { id: 4, name: "Curl de Piernas Tumbado", sets: "4", reps: "12", done: false },
    { id: 5, name: "Elevación de Talones (Pantorrilla)", sets: "4", reps: "20", done: false },
  ])

  const [classes, setClasses] = useState<GymClass[]>([
    { id: 1, name: "CrossFit WOD", time: "07:00 AM - 08:00 AM", trainer: "Carlos Gómez", capacity: 20, slotsLeft: 4, reserved: false },
    { id: 2, name: "Spinning Pro", time: "06:30 PM - 07:30 PM", trainer: "Ana Martínez", capacity: 15, slotsLeft: 1, reserved: false },
    { id: 3, name: "Power Yoga", time: "08:00 PM - 09:00 PM", trainer: "Laura Varela", capacity: 25, slotsLeft: 12, reserved: false },
  ])

  const [workoutFinished, setWorkoutFinished] = useState(false)

  function toggleExercise(id: number) {
    const updated = exercises.map(ex => {
      if (ex.id === id) {
        const nextState = !ex.done
        if (nextState) {
          toast.success(`¡Buen trabajo! Ejercicio completado: ${ex.name}`)
        }
        return { ...ex, done: nextState }
      }
      return ex
    })
    setExercises(updated)

    // Check if all are done
    const allDone = updated.every(ex => ex.done)
    if (allDone && !workoutFinished) {
      setWorkoutFinished(true)
      toast.success("🏆 ¡Rutina Completada!", {
        description: "Has completado todos los ejercicios de hoy. ¡Sigue así!",
      })
    }
  }

  function toggleClassReservation(id: number) {
    setClasses(prev => prev.map(c => {
      if (c.id === id) {
        const nextState = !c.reserved
        if (nextState) {
          toast.success(`¡Clase reservada con éxito!`, {
            description: `Te has registrado en "${c.name}" a las ${c.time}.`,
          })
          return { ...c, reserved: true, slotsLeft: c.slotsLeft - 1 }
        } else {
          toast.info(`Reserva cancelada`, {
            description: `Cancelaste tu registro en "${c.name}".`,
          })
          return { ...c, reserved: false, slotsLeft: c.slotsLeft + 1 }
        }
      }
      return c
    }))
  }

  const completedCount = exercises.filter(ex => ex.done).length
  const progressPercent = exercises.length > 0 ? (completedCount / exercises.length) * 100 : 0

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            ¡Hola, deportista! <Sparkles className="h-6 w-6 text-primary fill-primary/20" />
          </h1>
          <p className="text-muted-foreground">
            Hoy es un gran día para entrenar y superar tus límites.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-3.5 py-1.5 rounded-full text-sm font-semibold">
          <Award className="h-4 w-4" /> Nivel 3: Guerrero GESBOX
        </div>
      </div>

      {/* Main Grid: Membership card, KPI, Progress */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Card 1: Membership & QR */}
        <Card className="md:col-span-1 border-primary/20 bg-gradient-to-br from-card to-primary/5 hover:shadow-md transition-all duration-300">
          <CardHeader className="pb-3">
            <Badge className="bg-primary text-primary-foreground border-transparent mb-1 w-fit">PLAN PREMIUM</Badge>
            <CardTitle className="text-xl">Membresía Digital</CardTitle>
            <CardDescription>Código de acceso rápido en recepción</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center py-4">
            <div className="p-4 bg-white dark:bg-zinc-800 rounded-2xl shadow-inner border border-border flex items-center justify-center relative group">
              <QrCode className="h-40 w-40 text-black dark:text-white transition-all group-hover:scale-105 duration-300" />
              <div className="absolute inset-0 bg-black/5 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <span className="text-xs font-bold text-white bg-black/80 px-2 py-1 rounded-full uppercase">Escanear</span>
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs font-medium text-muted-foreground">ID de Socio: #GB-50493</p>
              <p className="text-sm font-bold text-emerald-500 mt-1 flex items-center justify-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span> Activo • Vigente hasta 19/Jun/2026
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Personal Stats */}
        <Card className="md:col-span-2 hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Tu Progreso Mensual</CardTitle>
            <CardDescription>Seguimiento de tu rendimiento en el último mes</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center text-center p-4 border border-border/60 rounded-xl bg-muted/20">
              <div className="p-3 bg-primary/10 rounded-full mb-3 text-primary">
                <Calendar className="h-6 w-6" />
              </div>
              <p className="text-3xl font-extrabold">14</p>
              <p className="text-sm font-medium text-muted-foreground mt-1">Asistencias este mes</p>
              <span className="text-[10px] text-emerald-500 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full mt-2">Meta: 18</span>
            </div>

            <div className="flex flex-col items-center text-center p-4 border border-border/60 rounded-xl bg-muted/20">
              <div className="p-3 bg-amber-500/10 rounded-full mb-3 text-amber-500">
                <Flame className="h-6 w-6" />
              </div>
              <p className="text-3xl font-extrabold">5,840</p>
              <p className="text-sm font-medium text-muted-foreground mt-1">Kcal Quemadas</p>
              <span className="text-[10px] text-emerald-500 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full mt-2">↑ 10% vs mes anterior</span>
            </div>

            <div className="flex flex-col items-center text-center p-4 border border-border/60 rounded-xl bg-muted/20">
              <div className="p-3 bg-sky-500/10 rounded-full mb-3 text-sky-500">
                <TrendingUp className="h-6 w-6" />
              </div>
              <p className="text-3xl font-extrabold">78.4 kg</p>
              <p className="text-sm font-medium text-muted-foreground mt-1">Peso Corporal Actual</p>
              <span className="text-[10px] text-sky-500 font-semibold bg-sky-500/10 px-2 py-0.5 rounded-full mt-2">Meta: 76.0 kg</span>
            </div>
          </CardContent>
          <CardFooter className="border-t border-border pt-4 flex justify-between items-center bg-muted/5">
            <span className="text-xs text-muted-foreground">Último pesaje: 15 de Mayo de 2026</span>
            <button className="text-xs font-bold text-primary hover:underline">Ver Historial de Pesos →</button>
          </CardFooter>
        </Card>
      </div>

      {/* Routine checklist & Class Booking split */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Workout Checklist */}
        <Card className="border-border hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Dumbbell className="h-5 w-5 text-primary" />
                  Rutina del Día: Pierna (Enfoque Cuádriceps)
                </CardTitle>
                <CardDescription>Marca los ejercicios que vayas completando en el gimnasio</CardDescription>
              </div>
              <Badge className="bg-primary/20 text-primary border-transparent">Día 2/4</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-muted-foreground">
                <span>Progreso de la rutina</span>
                <span>{completedCount} de {exercises.length} completados ({Math.round(progressPercent)}%)</span>
              </div>
              <Progress value={progressPercent} className="h-2 bg-muted [&>div]:bg-primary" />
            </div>

            <div className="divide-y divide-border pt-2">
              {exercises.map((ex) => (
                <div 
                  key={ex.id} 
                  onClick={() => toggleExercise(ex.id)}
                  className={`flex items-center justify-between py-3 cursor-pointer group hover:bg-muted/10 px-2 rounded-lg transition-all duration-150 ${ex.done ? 'opacity-60 bg-muted/5' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-5 w-5 rounded-md border flex items-center justify-center transition-all ${ex.done ? 'border-primary bg-primary text-primary-foreground' : 'border-input group-hover:border-primary'}`}>
                      {ex.done && <CheckCircle2 className="h-4 w-4" />}
                    </div>
                    <span className={`text-sm font-medium ${ex.done ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                      {ex.name}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground font-semibold bg-muted px-2 py-1 rounded-md">
                    {ex.sets} series x {ex.reps} reps
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="border-t border-border pt-4 bg-muted/5 text-center justify-center">
            {workoutFinished ? (
              <p className="text-emerald-500 font-bold text-sm flex items-center gap-1.5">
                🎉 ¡Felicidades! Completaste tu rutina de hoy. ¡Descansa y recupérate!
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Toca cualquier ejercicio para marcarlo como completado.
              </p>
            )}
          </CardFooter>
        </Card>

        {/* Classes Booking */}
        <Card className="border-border hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Reservar Clases Dirigidas
            </CardTitle>
            <CardDescription>Clases disponibles para programar el día de hoy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {classes.map((cls) => (
              <div 
                key={cls.id} 
                className={`p-4 border rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 ${cls.reserved ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground/30'}`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-foreground">{cls.name}</span>
                    {cls.slotsLeft <= 2 && !cls.reserved && (
                      <Badge variant="destructive" className="bg-red-500 text-white border-transparent text-[10px] px-1.5 py-0">¡ÚLTIMOS CUPOS!</Badge>
                    )}
                    {cls.reserved && (
                      <Badge className="bg-emerald-500 text-white border-transparent text-[10px] px-1.5 py-0 flex items-center gap-0.5">RESERVADO</Badge>
                    )}
                  </div>
                  <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {cls.time}</span>
                    <span>Instructor: {cls.trainer}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <span className="text-xs text-muted-foreground font-semibold">
                    {cls.slotsLeft} de {cls.capacity} cupos libres
                  </span>
                  <button 
                    onClick={() => toggleClassReservation(cls.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                      cls.reserved 
                        ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90' 
                        : 'bg-primary text-primary-foreground hover:bg-primary/90'
                    }`}
                  >
                    {cls.reserved ? "Cancelar" : "Reservar"}
                  </button>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="border-t border-border pt-4 bg-muted/5 flex justify-between items-center text-xs text-muted-foreground">
            <span>* Se requiere cancelar la reserva mínimo 1 hora antes de la clase.</span>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
