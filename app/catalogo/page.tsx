import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductCatalog } from "@/components/product-catalog"

export default function CatalogoPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ProductCatalog />
      </main>
      <Footer />
    </div>
  )
}
