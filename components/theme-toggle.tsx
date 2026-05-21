"use client"

import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-9 w-9 rounded-lg bg-muted/50 animate-pulse" />
  }

  const isDark = theme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex items-center justify-center h-9 w-9 rounded-lg border border-border bg-card text-foreground hover:bg-muted hover:text-primary transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
      title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      aria-label="Cambiar tema"
    >
      <div className="relative h-5 w-5 flex items-center justify-center overflow-hidden">
        {isDark ? (
          <Sun className="h-5 w-5 text-primary transition-all duration-300 transform rotate-0 scale-100" />
        ) : (
          <Moon className="h-5 w-5 text-primary transition-all duration-300 transform rotate-0 scale-100" />
        )}
      </div>
    </button>
  )
}
