"use client"

import { useState } from "react"
import Image from "next/image"
import { ExternalLink, Monitor, Globe } from "lucide-react"
import type { Game } from "@/lib/games-data"

function SteamIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M11.979 0C5.678 0 .511 4.86.022 10.96l6.432 2.658a3.387 3.387 0 0 1 1.912-.588c.063 0 .125.002.188.006l2.861-4.142V8.77a4.517 4.517 0 0 1 4.517-4.517 4.517 4.517 0 0 1 4.517 4.517 4.517 4.517 0 0 1-4.517 4.517h-.105l-4.076 2.911c0 .052.004.105.004.159a3.392 3.392 0 0 1-3.392 3.392 3.396 3.396 0 0 1-3.357-2.907L.236 12.58C1.405 18.873 6.938 23.7 13.5 23.7c7.456 0 13.5-6.044 13.5-13.5S19.456-3.3 12-3.3c-.007 0-.014 3.3-.021 3.3z" />
    </svg>
  )
}

export function GameCard({ game, index }: { game: Game; index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <article
      className="group relative overflow-hidden rounded-xl border border-border/40 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={game.image}
          alt={`${game.title} game artwork`}
          fill
          className={`object-cover transition-transform duration-500 ${
            isHovered ? "scale-105" : "scale-100"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
        <div className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-serif text-sm font-bold text-accent-foreground">
          {index + 1}
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-card/80 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
          {game.releaseYear}
        </div>
      </div>

      <div className="relative p-5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-foreground font-serif">
              {game.title}
            </h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              by {game.developer}
            </p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">{game.genre}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {game.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {game.description}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <Monitor className="h-3.5 w-3.5" />
          <span>{game.platforms.join(" / ")}</span>
        </div>

        <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary">
          <span>{game.rating}</span>
        </div>

        <div className="mt-5 flex gap-3">
          <a
            href={game.steamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-secondary py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
          >
            <SteamIcon className="h-4 w-4" />
            Steam Page
            <ExternalLink className="h-3 w-3 opacity-50" />
          </a>
          <a
            href={game.developerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:brightness-110"
          >
            <Globe className="h-4 w-4" />
            Developer
            <ExternalLink className="h-3 w-3 opacity-50" />
          </a>
        </div>
      </div>
    </article>
  )
}
