"use client"

import { useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { usePurchases } from "@/lib/purchases-context"
import { useRouter } from "next/navigation"
import { User, ShoppingBag, BookOpen, Calendar } from "lucide-react"
import Link from "next/link"

export default function MinhaContaPage() {
  const { user, isAuthenticated } = useAuth()
  const { purchases, getPurchasedBooks } = usePurchases()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  const purchasedBooks = getPurchasedBooks()
  const totalSpent = purchases.reduce((sum, purchase) => sum + purchase.total, 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-2">Minha Conta</h1>
            <p className="text-muted-foreground">Gerencie suas informações e acesse seus e-books</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            {/* Stats Cards */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Conta</p>
                    <p className="text-lg font-semibold text-foreground">Ativa</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-accent/10 p-3">
                    <BookOpen className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">E-books</p>
                    <p className="text-lg font-semibold text-foreground">{purchasedBooks.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <ShoppingBag className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Compras</p>
                    <p className="text-lg font-semibold text-foreground">{purchases.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-accent/10 p-3">
                    <Calendar className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Gasto</p>
                    <p className="text-lg font-semibold text-foreground">R$ {totalSpent.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* User Info */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Informações Pessoais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Nome</p>
                  <p className="font-medium text-foreground">{user?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">E-mail</p>
                  <p className="font-medium text-foreground">{user?.email}</p>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Editar Perfil
                </Button>
              </CardContent>
            </Card>

            {/* Recent Purchases */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Compras Recentes</CardTitle>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/meus-ebooks">Ver Todos</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {purchases.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground mb-4">Você ainda não fez nenhuma compra</p>
                    <Button asChild>
                      <Link href="/catalogo">Explorar E-books</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {purchases.slice(0, 3).map((purchase) => (
                      <div key={purchase.id} className="flex items-center justify-between border-b border-border pb-4">
                        <div>
                          <p className="font-medium text-foreground">
                            {purchase.items.length} {purchase.items.length === 1 ? "e-book" : "e-books"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(purchase.date).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                        <p className="font-semibold text-foreground">R$ {purchase.total.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Button variant="outline" size="lg" className="h-auto py-4 bg-transparent" asChild>
              <Link href="/meus-ebooks" className="flex flex-col items-center gap-2">
                <BookOpen className="h-6 w-6" />
                <span>Meus E-books</span>
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-auto py-4 bg-transparent" asChild>
              <Link href="/catalogo" className="flex flex-col items-center gap-2">
                <ShoppingBag className="h-6 w-6" />
                <span>Comprar Mais</span>
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-auto py-4 bg-transparent" asChild>
              <Link href="/ajuda" className="flex flex-col items-center gap-2">
                <User className="h-6 w-6" />
                <span>Central de Ajuda</span>
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
