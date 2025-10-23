"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/lib/cart-context"
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function CarrinhoPage() {
  const { items, removeItem, total, itemCount } = useCart()

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-8">Carrinho de Compras</h1>

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
              <h2 className="text-2xl font-semibold text-foreground mb-2">Seu carrinho está vazio</h2>
              <p className="text-muted-foreground mb-6">Adicione e-books ao seu carrinho para continuar</p>
              <Button asChild>
                <Link href="/catalogo">Explorar E-books</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div className="relative w-20 h-28 flex-shrink-0 rounded-md overflow-hidden bg-muted">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground mb-1 line-clamp-2">{item.title}</h3>
                          <p className="text-sm text-muted-foreground mb-2">{item.author}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-bold text-foreground">R$ {item.price.toFixed(2)}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeItem(item.id)}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              Remover
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-20">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-foreground mb-4">Resumo do Pedido</h2>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          Subtotal ({itemCount} {itemCount === 1 ? "item" : "itens"})
                        </span>
                        <span className="font-medium text-foreground">R$ {total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Desconto</span>
                        <span className="font-medium text-green-600">R$ 0,00</span>
                      </div>
                      <div className="border-t border-border pt-3">
                        <div className="flex justify-between">
                          <span className="text-lg font-semibold text-foreground">Total</span>
                          <span className="text-2xl font-bold text-foreground">R$ {total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                    <Button className="w-full gap-2" size="lg" asChild>
                      <Link href="/checkout">
                        Finalizar Compra
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" className="w-full mt-3 bg-transparent" asChild>
                      <Link href="/catalogo">Continuar Comprando</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
