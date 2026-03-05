import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { GamesGrid } from "@/components/games-grid"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Global colourful background blobs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[oklch(0.55_0.22_310/0.15)] blur-[120px]" />
        <div className="absolute -right-32 top-1/4 h-[500px] w-[500px] rounded-full bg-[oklch(0.65_0.20_50/0.12)] blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/3 h-[450px] w-[450px] rounded-full bg-[oklch(0.55_0.20_180/0.10)] blur-[110px]" />
        <div className="absolute -bottom-32 -right-20 h-[500px] w-[500px] rounded-full bg-[oklch(0.60_0.22_270/0.12)] blur-[120px]" />
      </div>
      <div className="relative z-10">
        <Header />
        <Hero />
        <GamesGrid />
        <Footer />
      </div>
    </main>
  )
}
