import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Award, TrendingUp } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-muted/30 to-background py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary w-fit">
              <Award className="h-4 w-4" />
              <span>Conteúdo aprovado por especialistas</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Transforme seu futuro com conhecimento digital
            </h1>

            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              E-books educativos de alta qualidade para ENEM, ETEC e desenvolvimento pessoal. Aprenda no seu ritmo, onde
              e quando quiser.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/catalogo">
                  Explorar E-books
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/sobre">Saiba Mais</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">E-books</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">10k+</div>
                <div className="text-sm text-muted-foreground">Estudantes</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">4.9★</div>
                <div className="text-sm text-muted-foreground">Avaliação</div>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-4">
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <BookOpen className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold text-card-foreground mb-2">Acesso Imediato</h3>
                <p className="text-sm text-muted-foreground">
                  Download instantâneo após a compra. Comece a estudar agora mesmo.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <TrendingUp className="h-8 w-8 text-accent mb-4" />
                <h3 className="font-semibold text-card-foreground mb-2">Conteúdo Atualizado</h3>
                <p className="text-sm text-muted-foreground">
                  Material sempre atualizado com as últimas mudanças dos exames.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4 sm:mt-8">
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <Award className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold text-card-foreground mb-2">Qualidade Garantida</h3>
                <p className="text-sm text-muted-foreground">
                  Criado por professores experientes e aprovados em vestibulares.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-primary p-6 shadow-sm">
                <div className="text-primary-foreground">
                  <div className="text-3xl font-bold mb-2">30%</div>
                  <p className="text-sm opacity-90">de desconto na primeira compra com o código CATALIST30</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
