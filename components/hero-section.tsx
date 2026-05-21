import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-secondary">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-gym.jpg"
          alt="Interior moderno de gimnasio con iluminación dramática"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-24 pb-20">
        <div className="flex items-center gap-3">
          <div className="h-px w-10 bg-primary" />
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Transforma tu cuerpo
          </span>
        </div>

        <h1 className="max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-secondary-foreground md:text-7xl lg:text-8xl">
          <span className="text-balance">
            {"Tu mejor versión "}
            <span className="text-primary">comienza hoy</span>
          </span>
        </h1>

        <p className="max-w-xl text-lg leading-relaxed text-secondary-foreground/60 md:text-xl">
          Equipamiento de primera, entrenadores certificados y una comunidad
          que te impulsa a superar tus límites cada día.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/registro"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25"
          >
            {"Únete Ahora"}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-secondary-foreground/20 px-8 py-4 text-base font-semibold text-secondary-foreground transition-all hover:border-primary hover:text-primary"
          >
            Explorar servicios
          </a>
        </div>

        <div className="mt-8 flex items-center gap-10">
          <div>
            <p className="text-3xl font-extrabold text-primary">+500</p>
            <p className="text-sm text-secondary-foreground/50">Miembros activos</p>
          </div>
          <div className="h-10 w-px bg-secondary-foreground/10" />
          <div>
            <p className="text-3xl font-extrabold text-secondary-foreground">15+</p>
            <p className="text-sm text-secondary-foreground/50">Entrenadores</p>
          </div>
          <div className="h-10 w-px bg-secondary-foreground/10" />
          <div>
            <p className="text-3xl font-extrabold text-secondary-foreground">24/7</p>
            <p className="text-sm text-secondary-foreground/50">Acceso libre</p>
          </div>
        </div>
      </div>
    </section>
  )
}
