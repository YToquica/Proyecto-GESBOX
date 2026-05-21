import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"

export default async function EntrenadorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/auth/login")

  const role = user.user_metadata?.role || "cliente"
  if (role !== "entrenador" && role !== "admin") redirect("/mi-cuenta")

  const userName = `${user.user_metadata?.first_name || ""} ${user.user_metadata?.last_name || ""}`.trim() || user.email || ""

  return (
    <DashboardLayout role="entrenador" userName={userName}>
      {children}
    </DashboardLayout>
  )
}
