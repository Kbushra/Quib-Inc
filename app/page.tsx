import Link from "next/link";
import Card from "@/components/card";
import FeaturedGames from "@/components/featured-games";
import MusicCard from "@/components/music-card";
import { devlogs } from "@/lib/devlogs";
import { games } from "@/lib/games";
import { tracks } from "@/lib/tracks";
import DevlogArticle from "@/components/devlog-article";

const moreGames = games.filter((game) => game.featured).slice(0, 4);

export default function HomePage() {
    const latest = devlogs[0];

    return <>
        <section className="min-h-[calc(100svh-80px)] border-b-2 border-ink bg-canvas">
            <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:py-20">
                <div>
                    <h1 className="heading-text">
                        Quib Inc.
                    </h1>
                    <p className="body-text">
                        Quib Inc. is a small team managed by Aaqib Choudhury. We build jam games, as well as longer term projects,
                        and we also get involved in larger projects.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link href="/games" className="panel centred bg-accent! font-display">
                            Explore Games
                        </Link>
                        <Link href="/music" className="panel centred font-display">
                            Listen to Music
                        </Link>
                    </div>
                </div>

                <FeaturedGames games={games} />
            </div>
            <div className="mx-auto w-full max-w-6xl grid gap-6 md:grid-cols-3">
                <Link href="/" className="panel">
                    <h2 className="mt-1 text-2xl">Quib Inc.</h2>
                    <p className="mt-1 text-sm text-muted">You know us already! (:</p>
                </Link>
                <Link href="/mediaocre" className="panel">
                    <h2 className="mt-1 text-2xl">Mediaocre Games</h2>
                    <p className="mt-1 text-sm text-muted">Mediaocre Games works mainly on Undertem, an Undertale fangame that explores the consequences of a Dictatorship on a population.</p>
                </Link>
                <Link href="/team-thorn" className="panel">
                    <h2 className="mt-1 text-2xl">Team Thorn</h2>
                    <p className="mt-1 text-sm text-muted">Team Thorn works mainly on Floweytale, an Undertale fangame that takes an open-world approach to the once linear Underground, in order to explore Flowey's descent into chaos.</p>
                </Link>
            </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <div className="flex flex-row justify-between items-end w-1/1 mb-4">
                <h1 className="text-left heading-text">
                    Our Games
                </h1>
                <Link href="/games" className="text-right link">
                    Browse all games
                </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {moreGames.map((game) => <Card key={game.slug} link={`/games/${game.slug}`} name={game.name} cover={game.cover} />)}
            </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <div className="flex flex-row justify-between items-end w-1/1 mb-4">
                <h1 className="text-left heading-text">
                    Our Music
                </h1>
                <Link href="/music" className="text-right link">
                    Browse all music
                </Link>
            </div>
            <h1 className="heading-text">
                
            </h1>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {tracks.slice(0, 3).map((track) => <MusicCard key={track.youtube} track={track} />)}
            </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <div className="flex flex-row justify-between items-end w-1/1 mb-4">
                <h1 className="text-left heading-text">
                    Newest Newsletter
                </h1>
                <Link href="/devlog" className="text-right link">
                    View All Newsletters
                </Link>
            </div>
            <DevlogArticle key={latest.slug} post={latest}/>
        </section>
    </>;
}
