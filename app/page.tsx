import Link from "next/link";
import GameCard from "@/components/game-card";
import FeaturedGames from "@/components/featured-games";
import MusicCard from "@/components/music-card";
import SectionHeading from "@/components/section-heading";
import { PixelScene, PixelSpark } from "@/components/pixel-decor";
import { devlogs } from "@/lib/devlogs";
import { games } from "@/lib/games";
import { tracks } from "@/lib/tracks";

const moreGames = games.filter((game) => !game.featured).slice(0, 4);

export default function HomePage() {
  const latest = devlogs[0];

  return (
    <>
      <section className="flex min-h-[calc(100svh-80px)] items-center border-b-2 border-ink bg-canvas">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:py-20">
          <div className="enter">
            <h1 className="text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Games, Music, Websites
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Quib Inc. is a small team mainly by Aaqib Choudhury. We build jam games, as well as longer term projects,
              and we participate within larger groups as well.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/games"
                className="inline-flex min-h-12 items-center justify-center border-2 border-ink bg-accent px-6 py-3 font-display text-base text-ink shadow-pixel transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-pixel-lg active:translate-y-0"
              >
                Explore Games
              </Link>
              <Link
                href="/music"
                className="inline-flex min-h-12 items-center justify-center border-2 border-ink bg-paper px-6 py-3 font-display text-base text-ink shadow-pixel transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-pixel-lg active:translate-y-0"
              >
                Listen to Music
              </Link>
            </div>
          </div>

          <div className="enter" style={{ animationDelay: "120ms" }}>
            <FeaturedGames games={games} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading note="Browse all playable game pages produced by Quib Inc. Most titles are desktop-first releases.">
          Project Games
        </SectionHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {moreGames.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
        <Link
          href="/games"
          className="mt-10 inline-flex min-h-11 items-center border-b-2 border-ink text-sm no-underline transition-colors duration-150 hover:border-accent hover:text-accent-ink"
        >
          Explore Games
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading note="Tracks and OST pieces composed for Quib Inc. games. Each entry includes a direct embedded player.">
          Project Music
        </SectionHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.slice(0, 3).map((track) => (
            <MusicCard key={track.youtube} track={track} />
          ))}
        </div>
        <Link
          href="/music"
          className="mt-10 inline-flex min-h-11 items-center border-b-2 border-ink text-sm no-underline transition-colors duration-150 hover:border-accent hover:text-accent-ink"
        >
          Listen to Music
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading note="Project updates, progress checks and development logs from Quib Inc. and partner teams.">
          Most Recent Newsletter
        </SectionHeading>
        <Link
          href="/devlog"
          className="group block max-w-3xl border-2 border-ink bg-paper shadow-pixel transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-pixel-lg active:translate-y-0"
        >
          <div className="flex flex-wrap items-center gap-3 border-b-2 border-ink px-5 py-3">
            <span className="bg-accent-soft px-2 py-1 text-[11px]">{latest.date}</span>
            <span className="text-xs text-muted">Newsletter</span>
          </div>
          <div className="px-5 py-7">
            <h3 className="text-2xl sm:text-3xl">{latest.title}</h3>
            <p className="mt-2 font-display text-lg text-accent-ink">{latest.tagline}</p>
            <span className="mt-6 inline-flex min-h-11 items-center border-b-2 border-ink text-sm no-underline transition-colors duration-150 group-hover:border-accent group-hover:text-accent-ink">
              View All Updates
            </span>
          </div>
        </Link>
      </section>
    </>
  );
}
