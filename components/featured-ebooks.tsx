"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { useRouter } from "next/navigation"

const featuredBooks = [
  {
    id: 1,
    title: "Guia Completo ENEM 2025",
    author: "Prof. Ana Silva",
    category: "ENEM",
    price: "R$ 49,90",
    rating: 4.9,
    reviews: 234,
    image: "/ebook-cover-enem-study-guide.jpg",
    badge: "Mais Vendido",
  },
  {
    id: 2,
    title: "Matemática para ETEC",
    author: "Prof. Carlos Santos",
    category: "ETEC",
    price: "R$ 39,90",
    rating: 4.8,
    reviews: 156,
    image: "/ebook-cover-mathematics-etec.jpg",
    badge: "Novo",
  },
  {
    id: 3,
    title: "Redação Nota 1000",
    author: "Profa. Maria Oliveira",
    category: "ENEM",
    price: "R$ 44,90",
    rating: 5.0,
    reviews: 312,
    image: "/ebook-cover-essay-writing.jpg",
    badge: "Destaque",
  },
  {
    id: 4,
    title: "Produtividade nos Estudos",
    author: "Dr. João Ferreira",
    category: "Desenvolvimento",
    price: "R$ 34,90",
    rating: 4.7,
    reviews: 189,
    image: "/ebook-cover-productivity-study.jpg",
  },
]

export function FeaturedEbooks() {
  const { addItem } = useCart()
  const router = useRouter()

  const handleAddToCart = (book: (typeof featuredBooks)[0]) => {
    addItem({
      id: book.id,
      title: book.title,
      author: book.author,
      price: Number.parseFloat(book.price.replace("R$ ", "").replace(",", ".")),
      image: book.image,
      category: book.category,
    })
    router.push("/carrinho")
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-12">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">E-books em Destaque</h2>
              <p className="text-muted-foreground mt-2">Os mais populares entre nossos estudantes</p>
            </div>
            <Button variant="outline" asChild className="hidden sm:flex bg-transparent">
              <Link href="/catalogo">Ver Todos</Link>
            </Button>
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredBooks.map((book) => (
            <Card key={book.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={book.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                  {book.badge && (
                    <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">{book.badge}</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2 text-xs">
                  {book.category}
                </Badge>
                <h3 className="font-semibold text-card-foreground mb-1 line-clamp-2">{book.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{book.author}</p>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="text-sm font-medium text-foreground">{book.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">({book.reviews})</span>
                </div>
                <div className="text-2xl font-bold text-foreground">{book.price}</div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full gap-2" onClick={() => handleAddToCart(book)}>
                  <ShoppingCart className="h-4 w-4" />
                  Comprar Agora
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 flex justify-center sm:hidden">
          <Button variant="outline" asChild className="w-full max-w-xs bg-transparent">
            <Link href="/catalogo">Ver Todos os E-books</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
