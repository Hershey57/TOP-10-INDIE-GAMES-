import { Gamepad2 } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/30 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Gamepad2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-foreground font-serif">
              Indie Vault
            </h1>
            <p className="text-xs text-muted-foreground">
              Top 10 Indie Games
            </p>
          </div>
        </div>
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#games"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Games
          </a>
          <a
            href="#about"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </a>
        </nav>
      </div>
    </header>
  )
}
