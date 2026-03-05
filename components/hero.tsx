import { Sparkles, ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/30">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(0.55_0.22_310/0.18),transparent_50%),radial-gradient(ellipse_at_bottom_right,oklch(0.65_0.20_50/0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,oklch(0.55_0.18_180/0.08),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-24 text-center lg:py-36">
        <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span className="text-xs font-medium text-accent">
            Curated Collection
          </span>
        </div>
        <h1 className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight text-foreground font-serif md:text-6xl lg:text-7xl">
          The Greatest Indie Games Ever Made
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          A handpicked collection of the top 10 indie titles that redefined
          gaming. Explore their stories, find them on Steam, and visit the
          studios behind them.
        </p>
        <a
          href="#games"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
        >
          Explore the Collection
          <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  )
}
