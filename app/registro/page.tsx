import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { RegistrationForm } from "@/components/registration-form"

export default function RegistroPage() {
  return (
    <div className="flex min-h-screen">
      {/* Panel izquierdo - Branding */}
      <div className="hidden flex-col justify-between bg-secondary p-12 lg:flex lg:w-1/2">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center rounded-lg bg-primary px-3 py-1.5">
            <span className="text-xl font-extrabold tracking-tight text-primary-foreground">
              GESBOX
            </span>
          </div>
        </Link>

        <div className="flex flex-col gap-6">
          <h1 className="text-4xl font-extrabold leading-tight text-secondary-foreground xl:text-5xl">
            <span className="text-balance">
              {"Comienza tu "}
              <span className="text-primary">{"transformación"}</span>
              {" hoy"}
            </span>
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-secondary-foreground/60">
            {"Únete a más de 500 miembros que ya están alcanzando sus metas con GESBOX."}
          </p>

          <div className="mt-4 flex items-center gap-8">
            <div>
              <p className="text-2xl font-extrabold text-primary">7 días</p>
              <p className="text-sm text-secondary-foreground/50">Prueba gratis</p>
            </div>
            <div className="h-8 w-px bg-secondary-foreground/10" />
            <div>
              <p className="text-2xl font-extrabold text-secondary-foreground">Sin</p>
              <p className="text-sm text-secondary-foreground/50">Permanencia</p>
            </div>
            <div className="h-8 w-px bg-secondary-foreground/10" />
            <div>
              <p className="text-2xl font-extrabold text-secondary-foreground">100%</p>
              <p className="text-sm text-secondary-foreground/50">{"Satisfacción"}</p>
            </div>
          </div>
        </div>

        <p className="text-sm text-secondary-foreground/30">
          {"© 2026 GESBOX. Todos los derechos reservados."}
        </p>
      </div>

      {/* Panel derecho - Formulario */}
      <div className="flex flex-1 flex-col bg-background">
        <div className="flex items-center justify-between p-6 lg:justify-end">
          <Link href="/" className="flex items-center gap-2 lg:hidden">
            <div className="flex items-center justify-center rounded-lg bg-primary px-3 py-1.5">
              <span className="text-lg font-extrabold tracking-tight text-primary-foreground">
                GESBOX
              </span>
            </div>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 pb-12">
          <div className="w-full max-w-lg">
            <div className="mb-8 flex flex-col gap-2">
              <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">
                Crea tu cuenta
              </h2>
              <p className="text-muted-foreground">
                Completa tus datos y empieza tu prueba gratuita de 7 días.
              </p>
            </div>
            <RegistrationForm />
          </div>
        </div>
      </div>
    </div>
  )
}
