import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer id="contacto" className="bg-secondary border-t border-secondary-foreground/10">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="flex flex-col gap-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center rounded-lg bg-primary px-3 py-1.5">
                <span className="text-lg font-extrabold tracking-tight text-primary-foreground">
                  GESBOX
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-secondary-foreground/50">
              Tu gimnasio de confianza con la mejor tecnología y los mejores profesionales para ayudarte a
              alcanzar tus metas.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-secondary-foreground">
              Enlaces
            </h4>
            <nav className="flex flex-col gap-2">
              {["Inicio", "Servicios", "Planes", "Contacto"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm text-secondary-foreground/50 transition-colors hover:text-primary"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-secondary-foreground">
              Horarios
            </h4>
            <div className="flex flex-col gap-2 text-sm text-secondary-foreground/50">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Lun - Vie: 6:00 - 23:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>{"Sáb - Dom: 8:00 - 21:00"}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-secondary-foreground">
              Contacto
            </h4>
            <div className="flex flex-col gap-2 text-sm text-secondary-foreground/50">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>Av. Principal 1234, Ciudad</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 234 567 890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@gesbox.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-secondary-foreground/10 pt-8 text-center text-sm text-secondary-foreground/30">
          {"© 2026 GESBOX. Todos los derechos reservados."}
        </div>
      </div>
    </footer>
  )
}
