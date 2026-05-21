"use client"

import { useState } from "react"
import { 
  Users, 
  Dumbbell, 
  Calendar, 
  Clock, 
  Search, 
  Plus, 
  BookOpen, 
  Check, 
  User, 
  Sparkles,
  ClipboardList
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

interface Client {
  id: number
  name: string
  goal: string
  activeRoutine: string
  attendanceStreak: number
  compliance: number // percentage of workouts completed
}

interface AssignedClass {
  id: number
  name: string
  time: string
  location: string
  enrolled: number
  completed: boolean
}

export default function EntrenadorDashboard() {
  const [clients, setClients] = useState<Client[]>([
    { id: 1, name: "Sofía Rodríguez", goal: "Hipertrofia Glúteos", activeRoutine: "Pierna - Enfoque Cuádriceps", attendanceStreak: 5, compliance: 90 },
    { id: 2, name: "Mateo Silva", goal: "Pérdida de Grasa", activeRoutine: "Full Body Metabólico", attendanceStreak: 3, compliance: 75 },
    { id: 3, name: "Lucas Pereyra", goal: "Acondicionamiento Físico", activeRoutine: "Fuerza Empujes/Tirones", attendanceStreak: 1, compliance: 50 },
    { id: 4, name: "María Ortega", goal: "Fuerza Máxima (Powerlifting)", activeRoutine: "Smolov Jr Squat", attendanceStreak: 8, compliance: 98 },
  ])

  const [classes, setClasses] = useState<AssignedClass[]>([
    { id: 1, name: "CrossFit WOD", time: "07:00 AM - 08:00 AM", location: "Zona Funcional", enrolled: 16, completed: true },
    { id: 2, name: "Fuerza & Acondicionamiento", time: "11:00 AM - 12:00 PM", location: "Zona de Pesas", enrolled: 8, completed: false },
    { id: 3, name: "Calistenia Principiantes", time: "05:00 PM - 06:00 PM", location: "Estructuras Libres", enrolled: 12, completed: false },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  
  // Routine Form State
  const [exerciseName, setExerciseName] = useState("")
  const [sets, setSets] = useState("4")
  const [reps, setReps] = useState("12")

  function handleAssignRoutine(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedClient) {
      toast.error("Por favor selecciona un cliente de la lista primero.")
      return
    }
    if (!exerciseName) {
      toast.error("Ingresa el nombre del ejercicio.")
      return
    }

    toast.success(`¡Ejercicio asignado con éxito!`, {
      description: `Se añadió "${exerciseName}" (${sets}x${reps}) a la rutina de ${selectedClient.name}.`,
    })

    setExerciseName("")
  }

  function handleToggleClass(id: number) {
    setClasses(prev => prev.map(c => {
      if (c.id === id) {
        const nextState = !c.completed
        if (nextState) {
          toast.success(`¡Clase marcada como impartida!`, {
            description: `Se registró la asistencia para "${c.name}".`
          })
        }
        return { ...c, completed: nextState }
      }
      return c
    }))
  }

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.goal.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Panel de Entrenador
          </h1>
          <p className="text-muted-foreground">
            Diseña rutinas, supervisa alumnos y organiza tus clases dirigidas hoy.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-3.5 py-1.5 rounded-full text-sm font-semibold w-fit">
          💪 Coach Certificado GESBOX
        </div>
      </div>

      {/* Stats row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 py-6">
            <div className="p-3.5 bg-primary/10 text-primary rounded-xl">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">{clients.length}</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Clientes Asignados</p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 py-6">
            <div className="p-3.5 bg-primary/10 text-primary rounded-xl">
              <Dumbbell className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">18</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Rutinas Activas</p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="flex items-center gap-4 py-6">
            <div className="p-3.5 bg-primary/10 text-primary rounded-xl">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">3</p>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Clases Asignadas Hoy</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Split: Client list & Routine creator */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Clients management */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle>Mis Alumnos</CardTitle>
            <CardDescription>Supervisa y selecciona un alumno para prescribirle rutinas</CardDescription>
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Buscar alumno o meta..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  <th className="px-6 py-3.5">Alumno</th>
                  <th className="px-6 py-3.5">Objetivo</th>
                  <th className="px-6 py-3.5">Rutina Activa</th>
                  <th className="px-6 py-3.5">Cumplimiento</th>
                  <th className="px-6 py-3.5 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {filteredClients.map((client) => {
                  const isSelected = selectedClient?.id === client.id
                  return (
                    <tr 
                      key={client.id} 
                      className={`hover:bg-muted/10 transition-colors cursor-pointer ${isSelected ? 'bg-primary/5 border-l-4 border-l-primary' : ''}`}
                      onClick={() => setSelectedClient(client)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                            {client.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{client.name}</p>
                            <p className="text-[10px] text-muted-foreground font-semibold flex items-center gap-0.5">
                              🔥 Racha: {client.attendanceStreak} días
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold text-muted-foreground">{client.goal}</td>
                      <td className="px-6 py-4 text-xs text-muted-foreground">{client.activeRoutine}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-muted h-1.5 rounded-full overflow-hidden">
                            <div className="bg-primary h-full" style={{ width: `${client.compliance}%` }}></div>
                          </div>
                          <span className="text-xs font-bold">{client.compliance}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            isSelected 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-border'
                          }`}
                        >
                          {isSelected ? "Seleccionado" : "Editar"}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Prescription Form / Quick Routine Assign */}
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              Prescribir Ejercicio
            </CardTitle>
            <CardDescription>
              {selectedClient 
                ? `Añadir a la rutina de ${selectedClient.name}`
                : "Selecciona un alumno de la lista para prescribir ejercicios"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAssignRoutine} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Alumno Seleccionado</label>
                <div className="flex items-center gap-2.5 p-3 bg-muted/40 rounded-lg border border-border">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    {selectedClient ? selectedClient.name : "Nadie seleccionado"}
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="exercise" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Nombre del Ejercicio</label>
                <input 
                  id="exercise"
                  type="text" 
                  placeholder="Ej: Press de Banca Plano"
                  value={exerciseName}
                  onChange={(e) => setExerciseName(e.target.value)}
                  disabled={!selectedClient}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sets" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Series</label>
                  <select 
                    id="sets"
                    value={sets}
                    onChange={(e) => setSets(e.target.value)}
                    disabled={!selectedClient}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50"
                  >
                    <option value="1">1 serie</option>
                    <option value="2">2 series</option>
                    <option value="3">3 series</option>
                    <option value="4">4 series</option>
                    <option value="5">5 series</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="reps" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Repeticiones</label>
                  <input 
                    id="reps"
                    type="text" 
                    placeholder="Ej: 10-12 o al fallo"
                    value={reps}
                    onChange={(e) => setReps(e.target.value)}
                    disabled={!selectedClient}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={!selectedClient}
                className="w-full mt-2 py-2.5 px-4 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary/90 transition-all shadow-md shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Plus className="h-4 w-4" /> Asignar Ejercicio
              </button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Coach Agenda */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Agenda de Clases de Hoy
          </CardTitle>
          <CardDescription>Mis horarios de clases programadas hoy. Marca las completadas al finalizar.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {classes.map((cls) => (
            <div 
              key={cls.id} 
              className={`p-4 border rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 ${cls.completed ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-border'}`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2.5 rounded-lg ${cls.completed ? 'bg-emerald-500/10 text-emerald-500' : 'bg-muted text-muted-foreground'}`}>
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-foreground">{cls.name}</span>
                    {cls.completed && (
                      <Badge className="bg-emerald-500 text-white border-transparent text-[10px] px-1.5 py-0">IMPARTIDA</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{cls.time} • {cls.location}</p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6">
                <span className="text-xs text-muted-foreground font-semibold">
                  👥 {cls.enrolled} miembros inscritos
                </span>
                <button 
                  onClick={() => handleToggleClass(cls.id)}
                  className={`px-4.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                    cls.completed 
                      ? 'bg-muted text-muted-foreground hover:bg-border' 
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                >
                  {cls.completed ? "Desmarcar" : <>Finalizar Clase <Check className="h-3 w-3" /></>}
                </button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
