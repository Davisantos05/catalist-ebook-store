import Link from "next/link"
import { Flame } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Flame className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-none text-foreground">Catalist</span>
                <span className="text-xs text-muted-foreground">Loja Digital</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground">
              Transformando vidas através do conhecimento digital desde 2024.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Produtos</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/categoria/enem" className="text-sm text-muted-foreground hover:text-primary">
                  E-books ENEM
                </Link>
              </li>
              <li>
                <Link href="/categoria/etec" className="text-sm text-muted-foreground hover:text-primary">
                  E-books ETEC
                </Link>
              </li>
              <li>
                <Link href="/categoria/desenvolvimento" className="text-sm text-muted-foreground hover:text-primary">
                  Desenvolvimento
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="text-sm text-muted-foreground hover:text-primary">
                  Todos os E-books
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Empresa</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/sobre" className="text-sm text-muted-foreground hover:text-primary">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-sm text-muted-foreground hover:text-primary">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/termos" className="text-sm text-muted-foreground hover:text-primary">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="text-sm text-muted-foreground hover:text-primary">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Suporte</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/ajuda" className="text-sm text-muted-foreground hover:text-primary">
                  Central de Ajuda
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-muted-foreground hover:text-primary">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/pagamentos" className="text-sm text-muted-foreground hover:text-primary">
                  Formas de Pagamento
                </Link>
              </li>
              <li>
                <Link href="/downloads" className="text-sm text-muted-foreground hover:text-primary">
                  Como Baixar
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              © 2025 Catalist — Loja Digital. Todos os direitos reservados.
            </p>
            <p className="text-sm text-muted-foreground">Desenvolvido por Davi Luís Fernandes dos Santos</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
