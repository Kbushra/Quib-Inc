import type { Metadata } from "next";
import Link from "next/link";
import GameEmbed from "@/components/game-embed";
import { games, getGame } from "@/lib/games";
import NotFound from "@/app/not-found";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams()
{
    return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata>
{
    const { slug } = await params;
    const game = getGame(slug);
    if (!game) return { title: "Game not found" };
    return { title: game.name, description: game.description, openGraph: { images: [game.cover] } };
}

export default async function GamePage({ params }: Params)
{
    const { slug } = await params;
    const game = getGame(slug);
    if (!game) return NotFound();

    return <article className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <header className="mt-8 grid gap-9 border-b-2 border-ink pb-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
                <span className="inline-block bg-accent-soft px-3 py-1.5 text-xs">{game.tag}</span>
                <h1 className="heading-text">{game.name}</h1>
            </div>
            <div className="border-2 border-ink bg-paper shadow-pixel">
                <div className="aspect-[16/9] overflow-hidden">
                    <img src={game.cover} alt={`${game.name} cover art`} fetchPriority="high" decoding="sync" className="h-full w-full object-cover" />
                </div>
            </div>
        </header>

        <div className="mt-12 flex flex-col items-center gap-12">
            <div className="mt-6 w-fit h-fit">
                {
                    game.embed && game.embedWidth && game.embedHeight ?
                    <GameEmbed src={game.embed} title={game.name} width={game.embedWidth} height={game.embedHeight} /> :
                    <p className="text-muted">No embed available.</p>
                }
            </div>
            <aside>
                <h2 className="text-3xl">About</h2>
                <p className="body-text">{game.description}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                    {game.itch && <a className="panel centred font-display" href={game.itch}>Itch.io</a>}
                    {game.download && <a className="panel centred font-display" href={game.download}>Windows (.zip)</a>}
                </div>
            </aside>
        </div>

        {
            game.gallery && game.gallery.length > 0 &&
            <section className="mt-16 border-t-2 border-ink pt-12">
                <h2 className="text-3xl">Screenshots</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {game.gallery.map((image) => 
                    <div key={image} className="border-2 border-ink bg-paper shadow-pixel">
                        <img src={image} alt={`${game.name} screenshot`} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                    </div>)}
                </div>
            </section>
        }
    </article>;
}
