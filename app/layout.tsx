import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import './print.css'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })
const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  title: 'QR Platba | Generátor QR kódů pro bankovní platby',
  description: 'Zdarma vytvořte QR kód pro bankovní platbu podle českého standardu SPAYD. Okamžité generování, stažení a tisk.',
  openGraph: {
    title: 'QR Platba | Generátor QR kódů pro bankovní platby',
    description: 'Zdarma vytvořte QR kód pro bankovní platbu podle českého standardu SPAYD.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="cs" className={poppins.variable}>
      <body className={`${poppins.className} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </body>
    </html>
  )
}