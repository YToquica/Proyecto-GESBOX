import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-1/2 -right-1/4 h-[600px] w-[600px] rounded-full bg-secondary" />
        <div className="absolute -bottom-1/2 -left-1/4 h-[400px] w-[400px] rounded-full bg-secondary" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 text-center">
        <h2 className="text-balance text-3xl font-extrabold tracking-tight text-primary-foreground md:text-5xl">
          {"¿Listo para el cambio?"}
        </h2>
        <p className="max-w-xl text-lg text-primary-foreground/80">
          {"Únete a la comunidad GESBOX y empieza a transformar tu vida hoy mismo. Tu primera semana es gratis."}
        </p>
        <Link
          href="/registro"
          className="group inline-flex items-center gap-2 rounded-lg bg-secondary px-8 py-4 text-base font-semibold text-secondary-foreground transition-all hover:shadow-xl"
        >
          {"Únete Ahora"}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
