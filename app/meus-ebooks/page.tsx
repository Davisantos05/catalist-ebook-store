"use client"

import { useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { usePurchases } from "@/lib/purchases-context"
import { useRouter } from "next/navigation"
import { Download, BookOpen, FileText } from "lucide-react"
import Link from "next/link"

export default function MeusEbooksPage() {
  const { isAuthenticated } = useAuth()
  const { getPurchasedBooks } = usePurchases()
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

  const handleDownload = (bookTitle: string) => {
    // Simulate download
    alert(`Baixando: ${bookTitle}\n\nEm um sistema real, isso iniciaria o download do arquivo PDF.`)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-2">Meus E-books</h1>
            <p className="text-muted-foreground">
              {purchasedBooks.length} {purchasedBooks.length === 1 ? "e-book disponível" : "e-books disponíveis"} para
              download
            </p>
          </div>

          {purchasedBooks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <BookOpen className="h-16 w-16 text-muted-foreground mb-4" />
              <h2 className="text-2xl font-semibold text-foreground mb-2">Nenhum e-book adquirido</h2>
              <p className="text-muted-foreground mb-6 max-w-md">
                Você ainda não comprou nenhum e-book. Explore nosso catálogo e comece sua jornada de aprendizado!
              </p>
              <Button asChild size="lg">
                <Link href="/catalogo">Explorar Catálogo</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {purchasedBooks.map((book) => (
                <Card key={book.id} className="group overflow-hidden">
                  <CardHeader className="p-0">
                    <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                      <img
                        src={book.image || "/placeholder.svg"}
                        alt={book.title}
                        className="object-cover w-full h-full"
                      />
                      <Badge className="absolute top-3 right-3 bg-green-600 text-white">Adquirido</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {book.category}
                    </Badge>
                    <h3 className="font-semibold text-card-foreground mb-1 line-clamp-2">{book.title}</h3>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 flex flex-col gap-2">
                    <Button className="w-full gap-2" onClick={() => handleDownload(book.title)}>
                      <Download className="h-4 w-4" />
                      Baixar PDF
                    </Button>
                    <Button variant="outline" className="w-full gap-2 bg-transparent">
                      <FileText className="h-4 w-4" />
                      Ler Online
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}

          {/* Help Section */}
          {purchasedBooks.length > 0 && (
            <Card className="mt-12">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-semibold text-foreground mb-1">Precisa de ajuda?</h3>
                    <p className="text-sm text-muted-foreground">
                      Confira nosso guia sobre como baixar e ler seus e-books em diferentes dispositivos.
                    </p>
                  </div>
                  <Button variant="outline" asChild className="bg-transparent">
                    <Link href="/ajuda">Ver Guia</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
