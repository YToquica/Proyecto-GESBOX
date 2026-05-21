import Image from "next/image"
import { Dumbbell, Heart, Users } from "lucide-react"

const services = [
  {
    icon: Dumbbell,
    title: "Entrenamiento con pesas",
    description:
      "Zona equipada con las mejores máquinas y peso libre para alcanzar tus objetivos de fuerza.",
    image: "/images/training-weights.jpg",
  },
  {
    icon: Heart,
    title: "Cardio de alto rendimiento",
    description:
      "Cintas, bicicletas y elípticas de última generación para mejorar tu resistencia cardiovascular.",
    image: "/images/training-cardio.jpg",
  },
  {
    icon: Users,
    title: "Clases grupales",
    description:
      "Desde yoga hasta boxeo, nuestras clases dirigidas por instructores certificados te motivarán al máximo.",
    image: "/images/training-class.jpg",
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-primary" />
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Nuestros servicios
            </span>
            <div className="h-px w-10 bg-primary" />
          </div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Todo lo que necesitas para entrenar
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Equipamiento de primer nivel y programas adaptados a cualquier nivel de experiencia.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="flex flex-col gap-2 p-6">
                <h3 className="text-lg font-bold text-card-foreground">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
