import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const _inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'GESBOX - Gestiona tu gimnasio',
  description: 'GESBOX es la plataforma integral para la gesti\u00f3n de tu gimnasio. Controla miembros, entrenamientos y m\u00e1s.',
}

export const viewport = {
  themeColor: '#FF6B1A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
