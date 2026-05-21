"use client"

import { useState } from "react"
import { Dumbbell, Plus, Check, Award, ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { toast } from "sonner"

interface Exercise {
  id: number
  name: string
  sets: string
  reps: string
  weight: string
  rpe: string // Rate of Perceived Exertion
  notes: string
  done: boolean
}

export default function ClienteRutina() {
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: 1, name: "Sentadillas con Barra", sets: "4", reps: "10-12", weight: "80 kg", rpe: "8", notes: "Mantener la espalda recta, bajar controlado.", done: false },
    { id: 2, name: "Prensa de Piernas", sets: "3", reps: "12", weight: "140 kg", rpe: "8.5", notes: "No estirar completamente las rodillas arriba.", done: false },
    { id: 3, name: "Extensiones de Cuádriceps", sets: "3", reps: "15", weight: "45 kg", rpe: "9", notes: "Sostener 1 segundo al final del movimiento.", done: false },
    { id: 4, name: "Curl de Piernas Tumbado", sets: "4", reps: "12", weight: "40 kg", rpe: "8", notes: "Enfoque lento en la bajada (fase excéntrica).", done: false },
    { id: 5, name: "Elevación de Talones (Pantorrilla)", sets: "4", reps: "20", weight: "Bodyweight", rpe: "9.5", notes: "Sentir el estiramiento completo abajo.", done: false },
  ])

  function handleToggle(id: number) {
    setExercises(prev => prev.map(ex => {
      if (ex.id === id) {
        const nextState = !ex.done
        if (nextState) {
          toast.success(`¡Completado! +10 Puntos de Experiencia`)
        }
        return { ...ex, done: nextState }
      }
      return ex
    }))
  }

  const doneCount = exercises.filter(e => e.done).length
  const progressPercent = (doneCount / exercises.length) * 100

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Dumbbell className="h-7 w-7 text-primary" /> Mi Rutina de Entrenamiento
          </h1>
          <p className="text-muted-foreground">
            Rutina personalizada prescrita por tu coach asignado.
          </p>
        </div>
        <div className="text-xs font-semibold text-primary bg-primary/10 border border-primary/20 px-3.5 py-1.5 rounded-full w-fit">
          Entrenador Asignado: Coach Carlos Gómez
        </div>
      </div>

      {/* Routine Detail Card */}
      <Card>
        <CardHeader className="pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle>Día 2: Pierna - Enfoque Cuádriceps</CardTitle>
            <CardDescription>Planificación de fuerza e hipertrofia del tren inferior</CardDescription>
          </div>
          <Badge className="bg-primary text-primary-foreground border-transparent">4 Días a la semana</Badge>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-muted-foreground">
              <span>Progreso de hoy</span>
              <span>{doneCount} de {exercises.length} ejercicios finalizados ({Math.round(progressPercent)}%)</span>
            </div>
            <Progress value={progressPercent} className="h-2.5 bg-muted [&>div]:bg-primary" />
          </div>

          {/* Exercises list layout */}
          <div className="space-y-4">
            {exercises.map((ex) => (
              <div 
                key={ex.id}
                onClick={() => handleToggle(ex.id)}
                className={`p-4 border rounded-xl flex flex-col md:flex-row justify-between gap-4 cursor-pointer hover:border-primary/30 transition-all duration-150 ${ex.done ? 'bg-muted/10 opacity-70 border-muted' : 'bg-card border-border'}`}
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <div className={`h-5 w-5 rounded-full border flex items-center justify-center transition-colors ${ex.done ? 'bg-primary border-primary text-primary-foreground' : 'border-input'}`}>
                      {ex.done && <Check className="h-3 w-3" />}
                    </div>
                    <span className={`font-bold text-sm text-foreground ${ex.done ? 'line-through text-muted-foreground' : ''}`}>{ex.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground pl-8">{ex.notes}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center md:text-right pl-8 md:pl-0 min-w-[250px] items-center">
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-muted-foreground tracking-wider">Series x Reps</span>
                    <span className="text-xs font-bold text-foreground">{ex.sets} x {ex.reps}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-muted-foreground tracking-wider">Peso Sugerido</span>
                    <span className="text-xs font-bold text-foreground">{ex.weight}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-muted-foreground tracking-wider">Esfuerzo (RPE)</span>
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full w-fit mx-auto md:ml-auto md:mr-0">{ex.rpe} / 10</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="border-t border-border pt-4 bg-muted/5 justify-between items-center text-xs text-muted-foreground">
          <span>* Recuerda calentar adecuadamente antes de comenzar el entrenamiento.</span>
          {doneCount === exercises.length && (
            <span className="text-emerald-500 font-bold flex items-center gap-1">🏆 ¡Excelente sesión completada hoy!</span>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
