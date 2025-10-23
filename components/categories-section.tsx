import { Button } from "@/components/ui/button"
import { BookOpen, GraduationCap, TrendingUp, Sparkles } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    name: "ENEM",
    description: "Prepare-se para o maior vestibular do Brasil",
    icon: GraduationCap,
    count: "200+ e-books",
    color: "bg-primary/10 text-primary",
    href: "/categoria/enem",
  },
  {
    name: "ETEC",
    description: "Material completo para vestibulinho técnico",
    icon: BookOpen,
    count: "150+ e-books",
    color: "bg-accent/10 text-accent",
    href: "/categoria/etec",
  },
  {
    name: "Desenvolvimento",
    description: "Cresça pessoal e profissionalmente",
    icon: TrendingUp,
    count: "100+ e-books",
    color: "bg-primary/10 text-primary",
    href: "/categoria/desenvolvimento",
  },
  {
    name: "Novidades",
    description: "Lançamentos e conteúdos exclusivos",
    icon: Sparkles,
    count: "50+ e-books",
    color: "bg-accent/10 text-accent",
    href: "/categoria/novidades",
  },
]

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">Explore por Categoria</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Encontre o conteúdo perfeito para seus objetivos de aprendizado
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.name} href={category.href} className="group">
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${category.color} mb-4`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-card-foreground mb-2 text-lg">{category.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">{category.count}</span>
                    <Button variant="ghost" size="sm" className="group-hover:text-primary">
                      Explorar →
                    </Button>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
