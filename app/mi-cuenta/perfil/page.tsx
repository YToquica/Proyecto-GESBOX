"use client"

import { useState, useEffect } from "react"
import { User, Mail, Phone, Lock, Save, Camera } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export default function ClientePerfil() {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProfile() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setProfile({
          firstName: user.user_metadata?.first_name || "",
          lastName: user.user_metadata?.last_name || "",
          email: user.email || "",
          phone: user.user_metadata?.phone || "",
        })
      }
      setLoading(false)
    }
    loadProfile()
  }, [])

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    
    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({
      data: {
        first_name: profile.firstName,
        last_name: profile.lastName,
        phone: profile.phone,
      }
    })

    setLoading(false)
    if (error) {
      toast.error("Error al actualizar perfil: " + error.message)
    } else {
      toast.success("¡Perfil actualizado con éxito!")
    }
  }

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground animate-pulse">Cargando perfil...</div>
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
          <User className="h-7 w-7 text-primary" /> Mi Perfil
        </h1>
        <p className="text-muted-foreground">
          Gestiona tus datos personales y configuración de cuenta.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Datos Personales</CardTitle>
          <CardDescription>Esta información es utilizada para tu registro y contacto oficial</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpdate} className="space-y-4">
            {/* Profile Avatar Mock */}
            <div className="flex items-center gap-4 pb-4 border-b border-border">
              <div className="h-20 w-20 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-bold text-2xl relative group cursor-pointer">
                {profile.firstName[0] || "U"}{profile.lastName[0] || ""}
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="h-5 w-5 text-white" />
                </div>
              </div>
              <div>
                <p className="font-bold text-sm text-foreground">Foto de Perfil</p>
                <p className="text-xs text-muted-foreground">JPG o PNG de máx 2MB</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Nombre</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input 
                    id="firstName"
                    type="text" 
                    value={profile.firstName}
                    onChange={(e) => setProfile(prev => ({ ...prev, firstName: e.target.value }))}
                    className="w-full pl-9 pr-4 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    required
                  />
                </div>
              </div>
              <div>
                <label htmlFor="lastName" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Apellido</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input 
                    id="lastName"
                    type="text" 
                    value={profile.lastName}
                    onChange={(e) => setProfile(prev => ({ ...prev, lastName: e.target.value }))}
                    className="w-full pl-9 pr-4 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Correo Electrónico</label>
              <div className="relative opacity-60">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  id="email"
                  type="email" 
                  value={profile.email}
                  disabled
                  className="w-full pl-9 pr-4 py-2 border border-border rounded-lg bg-muted text-sm text-foreground cursor-not-allowed"
                />
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">El correo electrónico no puede ser modificado por seguridad.</p>
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Teléfono de Contacto</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  id="phone"
                  type="tel" 
                  value={profile.phone}
                  onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full pl-9 pr-4 py-2 border border-border rounded-lg bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="+1 234 567 890"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full mt-2 py-2.5 px-4 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary/90 transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-1.5"
            >
              <Save className="h-4 w-4" /> Guardar Cambios
            </button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
