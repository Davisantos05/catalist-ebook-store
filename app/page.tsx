import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturedEbooks } from "@/components/featured-ebooks"
import { CategoriesSection } from "@/components/categories-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturedEbooks />
        <CategoriesSection />
      </main>
      <Footer />
    </div>
  )
}
