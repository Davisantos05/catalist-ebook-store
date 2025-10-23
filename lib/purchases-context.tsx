"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { CartItem } from "./cart-context"

interface Purchase {
  id: string
  items: CartItem[]
  total: number
  date: string
}

interface PurchasesContextType {
  purchases: Purchase[]
  addPurchase: (items: CartItem[], total: number) => void
  getPurchasedBooks: () => CartItem[]
}

const PurchasesContext = createContext<PurchasesContextType | undefined>(undefined)

export function PurchasesProvider({ children }: { children: ReactNode }) {
  const [purchases, setPurchases] = useState<Purchase[]>([])

  // Load purchases from localStorage on mount
  useEffect(() => {
    const savedPurchases = localStorage.getItem("catalist-purchases")
    if (savedPurchases) {
      setPurchases(JSON.parse(savedPurchases))
    }
  }, [])

  // Save purchases to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("catalist-purchases", JSON.stringify(purchases))
  }, [purchases])

  const addPurchase = (items: CartItem[], total: number) => {
    const newPurchase: Purchase = {
      id: Math.random().toString(36).substring(7),
      items,
      total,
      date: new Date().toISOString(),
    }
    setPurchases((prev) => [newPurchase, ...prev])
  }

  const getPurchasedBooks = () => {
    const allBooks: CartItem[] = []
    const bookIds = new Set<number>()

    purchases.forEach((purchase) => {
      purchase.items.forEach((item) => {
        if (!bookIds.has(item.id)) {
          bookIds.add(item.id)
          allBooks.push(item)
        }
      })
    })

    return allBooks
  }

  return (
    <PurchasesContext.Provider value={{ purchases, addPurchase, getPurchasedBooks }}>
      {children}
    </PurchasesContext.Provider>
  )
}

export function usePurchases() {
  const context = useContext(PurchasesContext)
  if (context === undefined) {
    throw new Error("usePurchases must be used within a PurchasesProvider")
  }
  return context
}
