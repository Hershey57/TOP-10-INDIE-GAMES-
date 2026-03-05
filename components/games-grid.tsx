import { games } from "@/lib/games-data"
import { GameCard } from "./game-card"

export function GamesGrid() {
  return (
    <section id="games" className="relative mx-auto max-w-7xl px-6 py-16 lg:py-24">
      <div className="pointer-events-none absolute -left-20 top-0 h-[350px] w-[350px] rounded-full bg-[oklch(0.60_0.22_270/0.08)] blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 top-1/2 h-[300px] w-[300px] rounded-full bg-[oklch(0.65_0.20_50/0.08)] blur-[90px]" />
      <div className="relative mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-foreground font-serif md:text-4xl">
          The Collection
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Ten indie games that pushed boundaries, told unforgettable stories, and
          proved that small studios can create monumental experiences.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {games.map((game, index) => (
          <GameCard key={game.id} game={game} index={index} />
        ))}
      </div>
    </section>
  )
}
