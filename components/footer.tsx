import { Gamepad2, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer id="about" className="relative border-t border-border/30 bg-card/50 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,oklch(0.55_0.20_310/0.10),transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Gamepad2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground font-serif">
                Indie Vault
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A curated showcase of the finest indie games that have left a
              lasting mark on the gaming industry. Built with love for the indie
              community.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="#games"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Browse Games
                </a>
              </li>
              <li>
                <a
                  href="https://store.steampowered.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Steam Store
                </a>
              </li>
              <li>
                <a
                  href="https://itch.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  itch.io
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">
              About This Project
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              This site is a fan-made tribute celebrating incredible indie games.
              All game information is sourced from publicly available data. Game
              trademarks belong to their respective owners.
            </p>
          </div>
        </div>
        <div className="mt-12 flex items-center justify-center gap-1.5 border-t border-border pt-8 text-sm text-muted-foreground">
          Made with <Heart className="h-3.5 w-3.5 text-primary" /> for indie games
        </div>
      </div>
    </footer>
  )
}
