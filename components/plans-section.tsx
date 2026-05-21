import Link from "next/link"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Básico",
    price: "29",
    period: "/mes",
    description: "Ideal para quienes empiezan su camino fitness.",
    features: [
      "Acceso a la zona de máquinas",
      "Horario de lunes a viernes",
      "Vestuarios y duchas",
      "1 clase grupal por semana",
    ],
    highlighted: false,
  },
  {
    name: "Premium",
    price: "49",
    period: "/mes",
    description: "Nuestro plan más popular con beneficios completos.",
    features: [
      "Acceso 24/7 ilimitado",
      "Todas las clases grupales",
      "Entrenador personal 2x/semana",
      "Zona de spa y sauna",
      "Plan nutricional personalizado",
    ],
    highlighted: true,
  },
  {
    name: "Elite",
    price: "79",
    period: "/mes",
    description: "Experiencia VIP para los más comprometidos.",
    features: [
      "Todo lo de Premium",
      "Entrenador personal 5x/semana",
      "Acceso a zona VIP exclusiva",
      "Suplementación incluida",
      "Sesiones de fisioterapia",
      "Parking gratuito",
    ],
    highlighted: false,
  },
]

export function PlansSection() {
  return (
    <section id="planes" className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-primary" />
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Planes
            </span>
            <div className="h-px w-10 bg-primary" />
          </div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-secondary-foreground md:text-5xl">
            Elige tu plan ideal
          </h2>
          <p className="max-w-2xl text-secondary-foreground/60">
            Planes flexibles adaptados a cada estilo de vida y objetivo personal.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 transition-all ${
                plan.highlighted
                  ? "border-2 border-primary bg-secondary shadow-2xl shadow-primary/10 ring-1 ring-primary/20"
                  : "border border-secondary-foreground/10 bg-secondary-foreground/5"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                  Popular
                </div>
              )}

              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold text-secondary-foreground">{plan.name}</h3>
                <p className="text-sm text-secondary-foreground/50">{plan.description}</p>
              </div>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-secondary-foreground">
                  {"$"}{plan.price}
                </span>
                <span className="text-sm text-secondary-foreground/50">{plan.period}</span>
              </div>

              <ul className="mt-8 flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-secondary-foreground/70">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/registro"
                className={`mt-8 block rounded-lg py-3 text-center text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
                    : "border border-secondary-foreground/20 text-secondary-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {"Únete Ahora"}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
