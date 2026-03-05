export interface Game {
  id: number
  title: string
  developer: string
  genre: string
  releaseYear: number
  description: string
  image: string
  steamUrl: string
  developerUrl: string
  tags: string[]
  rating: string
  platforms: string[]
}

export const games: Game[] = [
  {
    id: 1,
    title: "Hades",
    developer: "Supergiant Games",
    genre: "Roguelike, Action",
    releaseYear: 2020,
    description:
      "Defy the god of the dead as you hack and slash out of the Underworld in this rogue-like dungeon crawler. Hades combines fast-paced action with a rich, ever-unfolding story that builds with every escape attempt.",
    image: "/images/hades.jpg",
    steamUrl: "https://store.steampowered.com/app/1145360/Hades/",
    developerUrl: "https://www.supergiantgames.com/",
    tags: ["Roguelike", "Action", "Hack and Slash", "Mythology"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "Switch", "PS", "Xbox"],
  },
  {
    id: 2,
    title: "Hollow Knight",
    developer: "Team Cherry",
    genre: "Metroidvania, Action-Adventure",
    releaseYear: 2017,
    description:
      "Forge your own path in Hollow Knight, a classic action-adventure set in a vast, interconnected underground world. Explore twisting caverns, battle tainted creatures, and befriend bizarre bugs.",
    image: "/images/hollow-knight.jpg",
    steamUrl: "https://store.steampowered.com/app/367520/Hollow_Knight/",
    developerUrl: "https://www.teamcherry.com.au/",
    tags: ["Metroidvania", "Souls-like", "Exploration", "2D"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "Switch", "PS", "Xbox"],
  },
  {
    id: 3,
    title: "Stardew Valley",
    developer: "ConcernedApe",
    genre: "Farming Simulation, RPG",
    releaseYear: 2016,
    description:
      "Escape to the countryside and build the farm of your dreams. Stardew Valley is an open-ended farming RPG where you grow crops, raise animals, mine for ores, and build relationships with the townsfolk.",
    image: "/images/stardew-valley.jpg",
    steamUrl: "https://store.steampowered.com/app/413150/Stardew_Valley/",
    developerUrl: "https://www.stardewvalley.net/",
    tags: ["Farming", "Simulation", "Relaxing", "Pixel Art"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "Switch", "PS", "Xbox", "Mobile"],
  },
  {
    id: 4,
    title: "Celeste",
    developer: "Maddy Makes Games",
    genre: "Platformer, Adventure",
    releaseYear: 2018,
    description:
      "Help Madeline survive her inner demons on her journey to the top of Celeste Mountain. A narrative-driven, single-player adventure with tight controls, a charming cast, and a powerful story about overcoming anxiety.",
    image: "/images/celeste.jpg",
    steamUrl: "https://store.steampowered.com/app/504230/Celeste/",
    developerUrl: "https://www.celestegame.com/",
    tags: ["Platformer", "Difficult", "Pixel Art", "Story Rich"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "Switch", "PS", "Xbox"],
  },
  {
    id: 5,
    title: "Undertale",
    developer: "Toby Fox",
    genre: "RPG, Bullet Hell",
    releaseYear: 2015,
    description:
      "Fall into the Underground, a subterranean world full of monsters. In this RPG, you choose whether to fight or show mercy. Every choice you make alters the story and its ending in meaningful ways.",
    image: "/images/undertale.jpg",
    steamUrl: "https://store.steampowered.com/app/391540/Undertale/",
    developerUrl: "https://undertale.com/",
    tags: ["RPG", "Bullet Hell", "Story Rich", "Retro"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "Switch", "PS"],
  },
  {
    id: 6,
    title: "Cuphead",
    developer: "Studio MDHR",
    genre: "Run and Gun, Action",
    releaseYear: 2017,
    description:
      "A run and gun game inspired by 1930s cartoons. Cuphead features visually stunning hand-drawn animation, watercolor backgrounds, and original jazz recordings alongside brutally challenging boss battles.",
    image: "/images/cuphead.jpg",
    steamUrl: "https://store.steampowered.com/app/268910/Cuphead/",
    developerUrl: "https://www.studiomdhr.com/",
    tags: ["Difficult", "Hand-Drawn", "Co-op", "Boss Rush"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "Switch", "PS", "Xbox"],
  },
  {
    id: 7,
    title: "Dead Cells",
    developer: "Motion Twin",
    genre: "Roguevania, Action",
    releaseYear: 2018,
    description:
      "Dead Cells is a roguelite, metroidvania-inspired action-platformer. Explore an ever-changing castle, kill its keepers, and unravel the mystery of this cursed island. No checkpoints, permadeath, and a brutal but rewarding loop.",
    image: "/images/dead-cells.jpg",
    steamUrl: "https://store.steampowered.com/app/588650/Dead_Cells/",
    developerUrl: "https://www.motiontwin.com/",
    tags: ["Roguevania", "Action", "Permadeath", "Pixel Art"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "Switch", "PS", "Xbox", "Mobile"],
  },
  {
    id: 8,
    title: "Outer Wilds",
    developer: "Mobius Digital",
    genre: "Exploration, Mystery",
    releaseYear: 2019,
    description:
      "Outer Wilds is an open-world mystery about a solar system trapped in an endless time loop. Explore planets that change over time, unravel alien mysteries, and discover the secrets of a universe on the brink of destruction.",
    image: "/images/outer-wilds.jpg",
    steamUrl: "https://store.steampowered.com/app/753640/Outer_Wilds/",
    developerUrl: "https://www.mobiusdigitalgames.com/",
    tags: ["Exploration", "Mystery", "Space", "Open World"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "PS", "Xbox"],
  },
  {
    id: 9,
    title: "Disco Elysium",
    developer: "ZA/UM",
    genre: "RPG, Detective",
    releaseYear: 2019,
    description:
      "A groundbreaking open-world RPG where you play a detective with a unique skill system. Interrogate unforgettable characters, crack murders, and take bribes, or solve the case as an honest cop in a richly detailed world.",
    image: "/images/disco-elysium.jpg",
    steamUrl:
      "https://store.steampowered.com/app/632470/Disco_Elysium__The_Final_Cut/",
    developerUrl: "https://zaumstudio.com/",
    tags: ["RPG", "Detective", "Story Rich", "Choices Matter"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "PS", "Xbox", "Switch"],
  },
  {
    id: 10,
    title: "Shovel Knight",
    developer: "Yacht Club Games",
    genre: "Platformer, Action",
    releaseYear: 2014,
    description:
      "Shovel Knight is a sweeping classic action adventure game with awesome gameplay, memorable characters, and an 8-bit retro aesthetic. Become Shovel Knight and carve your way through the Order of No Quarter.",
    image: "/images/shovel-knight.jpg",
    steamUrl:
      "https://store.steampowered.com/app/250760/Shovel_Knight_Treasure_Trove/",
    developerUrl: "https://yachtclubgames.com/",
    tags: ["Retro", "Platformer", "Action", "8-bit"],
    rating: "Overwhelmingly Positive",
    platforms: ["PC", "Switch", "PS", "Xbox"],
  },
]
