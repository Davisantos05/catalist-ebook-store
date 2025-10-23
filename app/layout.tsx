import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"
import { PurchasesProvider } from "@/lib/purchases-context"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Catalist — Loja Digital de E-books",
  description: "E-books educativos para ENEM, ETEC e desenvolvimento pessoal",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        <AuthProvider>
          <PurchasesProvider>
            <CartProvider>{children}</CartProvider>
          </PurchasesProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
