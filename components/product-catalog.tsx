"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Star, ShoppingCart, SlidersHorizontal, X } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/lib/cart-context"
import { useRouter } from "next/navigation"

const allBooks = [
  {
    id: 1,
    title: "Guia Completo ENEM 2025",
    author: "Prof. Ana Silva",
    category: "ENEM",
    price: 49.9,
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
    price: 39.9,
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
    price: 44.9,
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
    price: 34.9,
    rating: 4.7,
    reviews: 189,
    image: "/ebook-cover-productivity-study.jpg",
  },
  {
    id: 5,
    title: "Física para ENEM",
    author: "Prof. Ricardo Lima",
    category: "ENEM",
    price: 42.9,
    rating: 4.8,
    reviews: 198,
    image: "/ebook-cover-physics-enem.jpg",
  },
  {
    id: 6,
    title: "Química Essencial ETEC",
    author: "Profa. Juliana Costa",
    category: "ETEC",
    price: 38.9,
    rating: 4.6,
    reviews: 142,
    image: "/ebook-cover-chemistry-etec.jpg",
  },
  {
    id: 7,
    title: "Gestão do Tempo",
    author: "Dr. Paulo Mendes",
    category: "Desenvolvimento",
    price: 29.9,
    rating: 4.5,
    reviews: 167,
    image: "/ebook-cover-time-management.jpg",
  },
  {
    id: 8,
    title: "Biologia Completa ENEM",
    author: "Profa. Fernanda Rocha",
    category: "ENEM",
    price: 46.9,
    rating: 4.9,
    reviews: 221,
    image: "/ebook-cover-biology-enem.jpg",
  },
  {
    id: 9,
    title: "Português para ETEC",
    author: "Prof. Marcos Alves",
    category: "ETEC",
    price: 36.9,
    rating: 4.7,
    reviews: 134,
    image: "/ebook-cover-portuguese-etec.jpg",
  },
  {
    id: 10,
    title: "Inteligência Emocional",
    author: "Dra. Beatriz Souza",
    category: "Desenvolvimento",
    price: 32.9,
    rating: 4.8,
    reviews: 203,
    image: "/ebook-cover-emotional-intelligence.jpg",
  },
  {
    id: 11,
    title: "História do Brasil ENEM",
    author: "Prof. André Martins",
    category: "ENEM",
    price: 41.9,
    rating: 4.6,
    reviews: 176,
    image: "/ebook-cover-history-brazil.jpg",
  },
  {
    id: 12,
    title: "Inglês Técnico ETEC",
    author: "Profa. Laura Santos",
    category: "ETEC",
    price: 35.9,
    rating: 4.5,
    reviews: 128,
    image: "/ebook-cover-technical-english.jpg",
  },
]

const categories = ["ENEM", "ETEC", "Desenvolvimento"]
const ratings = [5, 4, 3]

export function ProductCatalog() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedRatings, setSelectedRatings] = useState<number[]>([])
  const [priceRange, setPriceRange] = useState([0, 100])
  const [sortBy, setSortBy] = useState("popular")
  const { addItem } = useCart()
  const router = useRouter()

  // Filter logic
  const filteredBooks = allBooks.filter((book) => {
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(book.category)
    const ratingMatch = selectedRatings.length === 0 || selectedRatings.some((rating) => book.rating >= rating)
    const priceMatch = book.price >= priceRange[0] && book.price <= priceRange[1]
    return categoryMatch && ratingMatch && priceMatch
  })

  // Sort logic
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "popular":
      default:
        return b.reviews - a.reviews
    }
  })

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const toggleRating = (rating: number) => {
    setSelectedRatings((prev) => (prev.includes(rating) ? prev.filter((r) => r !== rating) : [...prev, rating]))
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedRatings([])
    setPriceRange([0, 100])
  }

  const activeFiltersCount =
    selectedCategories.length + selectedRatings.length + (priceRange[0] > 0 || priceRange[1] < 100 ? 1 : 0)

  // Filters component (reusable for both desktop and mobile)
  const FiltersContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Categorias</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
              />
              <Label htmlFor={`category-${category}`} className="text-sm cursor-pointer">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Faixa de Preço</h3>
        <div className="space-y-4">
          <Slider value={priceRange} onValueChange={setPriceRange} max={100} step={5} className="w-full" />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>R$ {priceRange[0]}</span>
            <span>R$ {priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Avaliação</h3>
        <div className="space-y-2">
          {ratings.map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <Checkbox
                id={`rating-${rating}`}
                checked={selectedRatings.includes(rating)}
                onCheckedChange={() => toggleRating(rating)}
              />
              <Label htmlFor={`rating-${rating}`} className="text-sm cursor-pointer flex items-center gap-1">
                {rating}
                <Star className="h-3 w-3 fill-primary text-primary" />
                {" e acima"}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
          Limpar Filtros ({activeFiltersCount})
        </Button>
      )}
    </div>
  )

  const handleAddToCart = (book: (typeof allBooks)[0]) => {
    addItem({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      image: book.image,
      category: book.category,
    })
    router.push("/carrinho")
  }

  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-2">Catálogo de E-books</h1>
          <p className="text-muted-foreground">
            {sortedBooks.length} {sortedBooks.length === 1 ? "e-book encontrado" : "e-books encontrados"}
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-20 rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold text-foreground">Filtros</h2>
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {activeFiltersCount}
                  </Badge>
                )}
              </div>
              <FiltersContent />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filters + Sort Bar */}
            <div className="flex items-center justify-between mb-6 gap-4">
              {/* Mobile Filters Button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden gap-2 bg-transparent">
                    <SlidersHorizontal className="h-4 w-4" />
                    Filtros
                    {activeFiltersCount > 0 && (
                      <Badge variant="secondary" className="ml-1 text-xs">
                        {activeFiltersCount}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <SheetHeader>
                    <SheetTitle>Filtros</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FiltersContent />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <Label htmlFor="sort" className="text-sm text-muted-foreground hidden sm:block">
                  Ordenar por:
                </Label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="popular">Mais Popular</option>
                  <option value="rating">Melhor Avaliação</option>
                  <option value="price-low">Menor Preço</option>
                  <option value="price-high">Maior Preço</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {sortedBooks.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {sortedBooks.map((book) => (
                  <Card key={book.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
                    <CardHeader className="p-0">
                      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                        <img
                          src={book.image || "/placeholder.svg"}
                          alt={book.title}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                        />
                        {book.badge && (
                          <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
                            {book.badge}
                          </Badge>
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
                      <div className="text-2xl font-bold text-foreground">R$ {book.price.toFixed(2)}</div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button className="w-full gap-2" onClick={() => handleAddToCart(book)}>
                        <ShoppingCart className="h-4 w-4" />
                        Adicionar ao Carrinho
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <X className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Nenhum e-book encontrado</h3>
                <p className="text-muted-foreground mb-4">Tente ajustar seus filtros para ver mais resultados</p>
                <Button onClick={clearFilters} variant="outline">
                  Limpar Filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
