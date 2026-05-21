"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const supabase = createClient()
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError("Credenciales incorrectas. Inténtalo de nuevo.")
      setLoading(false)
      return
    }

    // Redirect based on role
    const role = data.user?.user_metadata?.role || "cliente"
    const roleRedirects: Record<string, string> = {
      admin: "/admin",
      entrenador: "/entrenador",
      recepcionista: "/recepcion",
      cliente: "/mi-cuenta",
    }

    router.push(roleRedirects[role] || "/mi-cuenta")
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-secondary flex-col justify-center items-center p-12">
        <div className="max-w-md text-center">
          <h1 className="text-4xl font-bold text-primary-foreground mb-2">
            <span className="text-primary">GES</span>
            <span className="text-secondary-foreground">BOX</span>
          </h1>
          <p className="text-secondary-foreground/70 text-lg mt-4">
            Sistema de gestión integral para tu gimnasio
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 text-left">
            <div className="bg-secondary-foreground/5 rounded-lg p-4">
              <p className="text-secondary-foreground font-medium">Miembros</p>
              <p className="text-secondary-foreground/60 text-sm">Gestión completa</p>
            </div>
            <div className="bg-secondary-foreground/5 rounded-lg p-4">
              <p className="text-secondary-foreground font-medium">Clases</p>
              <p className="text-secondary-foreground/60 text-sm">Horarios y control</p>
            </div>
            <div className="bg-secondary-foreground/5 rounded-lg p-4">
              <p className="text-secondary-foreground font-medium">Pagos</p>
              <p className="text-secondary-foreground/60 text-sm">Cobros y reportes</p>
            </div>
            <div className="bg-secondary-foreground/5 rounded-lg p-4">
              <p className="text-secondary-foreground font-medium">Rutinas</p>
              <p className="text-secondary-foreground/60 text-sm">Planes personalizados</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center">
            <h1 className="text-3xl font-bold">
              <span className="text-primary">GES</span>
              <span className="text-foreground">BOX</span>
            </h1>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-2">Iniciar Sesión</h2>
          <p className="text-muted-foreground mb-8">Ingresa tus credenciales para acceder al sistema</p>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1.5">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
                placeholder="Tu contraseña"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            ¿No tienes cuenta?{" "}
            <Link href="/auth/signup" className="text-primary font-medium hover:underline">
              Regístrate
            </Link>
          </p>

          <p className="mt-3 text-center text-sm text-muted-foreground">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Volver al inicio
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
