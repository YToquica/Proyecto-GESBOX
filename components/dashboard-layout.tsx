"use client"

import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  Calendar,
  CreditCard,
  ClipboardList,
  UserCircle,
  LogOut,
  Settings,
  BarChart3,
  UserCheck,
} from "lucide-react"

type NavItem = {
  title: string
  href: string
  icon: React.ElementType
}

const adminNav: NavItem[] = [
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { title: "Miembros", href: "/admin/miembros", icon: Users },
  { title: "Entrenadores", href: "/admin/entrenadores", icon: Dumbbell },
  { title: "Clases", href: "/admin/clases", icon: Calendar },
  { title: "Planes", href: "/admin/planes", icon: ClipboardList },
  { title: "Pagos", href: "/admin/pagos", icon: CreditCard },
  { title: "Rutinas", href: "/admin/rutinas", icon: ClipboardList },
  { title: "Reportes", href: "/admin/reportes", icon: BarChart3 },
  { title: "Usuarios", href: "/admin/usuarios", icon: Settings },
]

const entrenadorNav: NavItem[] = [
  { title: "Dashboard", href: "/entrenador", icon: LayoutDashboard },
  { title: "Mis Clases", href: "/entrenador/clases", icon: Calendar },
  { title: "Mis Clientes", href: "/entrenador/clientes", icon: Users },
  { title: "Rutinas", href: "/entrenador/rutinas", icon: ClipboardList },
  { title: "Mi Perfil", href: "/entrenador/perfil", icon: UserCircle },
]

const recepcionNav: NavItem[] = [
  { title: "Dashboard", href: "/recepcion", icon: LayoutDashboard },
  { title: "Check-in", href: "/recepcion/checkin", icon: UserCheck },
  { title: "Miembros", href: "/recepcion/miembros", icon: Users },
  { title: "Pagos", href: "/recepcion/pagos", icon: CreditCard },
  { title: "Clases", href: "/recepcion/clases", icon: Calendar },
]

const clienteNav: NavItem[] = [
  { title: "Mi Cuenta", href: "/mi-cuenta", icon: LayoutDashboard },
  { title: "Mis Clases", href: "/mi-cuenta/clases", icon: Calendar },
  { title: "Mi Rutina", href: "/mi-cuenta/rutina", icon: ClipboardList },
  { title: "Mis Pagos", href: "/mi-cuenta/pagos", icon: CreditCard },
  { title: "Mi Perfil", href: "/mi-cuenta/perfil", icon: UserCircle },
]

const navByRole: Record<string, NavItem[]> = {
  admin: adminNav,
  entrenador: entrenadorNav,
  recepcionista: recepcionNav,
  cliente: clienteNav,
}

const roleTitles: Record<string, string> = {
  admin: "Administrador",
  entrenador: "Entrenador",
  recepcionista: "Recepcionista",
  cliente: "Cliente",
}

interface DashboardLayoutProps {
  children: React.ReactNode
  role: string
  userName: string
}

export function DashboardLayout({ children, role, userName }: DashboardLayoutProps) {
  const pathname = usePathname()
  const router = useRouter()
  const navItems = navByRole[role] || clienteNav

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/auth/login")
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b border-sidebar-border px-4 py-3">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold">
              <span className="text-primary">GES</span>
              <span className="text-sidebar-foreground">BOX</span>
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {roleTitles[role] || "Cliente"}
          </p>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navegación</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                    >
                      <a href={item.href}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-sidebar-border">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                <span>Cerrar Sesión</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <div className="px-3 pb-2">
            <p className="text-xs text-muted-foreground truncate">{userName}</p>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b border-border px-6">
          <SidebarTrigger className="-ml-2" />
          <Separator orientation="vertical" className="h-6" />
          <div className="flex-1">
            <h2 className="text-sm font-medium text-foreground">
              {navItems.find((item) => item.href === pathname)?.title || "Dashboard"}
            </h2>
          </div>
          <ThemeToggle />
        </header>
        <main className="flex-1 p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
