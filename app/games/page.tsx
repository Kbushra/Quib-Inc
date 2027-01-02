import type { Metadata } from "next";
import { Game, games } from "@/lib/games";
import Card from "@/components/card";

export const metadata: Metadata =
{
    title: "Games",
    description: "Browse games produced by Quib Inc. and co.",
};

function Section({ title, games, first }: { title: string, games: Game[], first?: boolean })
{
    const gameToCard = (game: Game, index: number) =>
        <Card key={game.slug} link={`/games/${game.slug}`} name={game.name} cover={game.cover} priority={index === 0} />;

    if (games.length == 0) return <></>;

    return <>
        <h2 className={`${first ? "mt-7" : "mt-16"} border-t-2 border-ink pt-12 text-3xl`}>{title}</h2>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {games.map(gameToCard)}
        </div>
    </>;
}

export default function GamesPage()
{
    const quib = games.filter((game) => game.studio === "quib-inc");
    const mediaocre = games.filter((game) => game.studio === "mediaocre-games");
    const thorn = games.filter((game) => game.studio === "team-thorn");
    const other = games.filter((game) => game.studio === "other");

    
    
    return <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div>
            <h1 className="heading-text">Games</h1>
            <p className="body-text">
                Browse games produced by Quib Inc. and co.
            </p>
        </div>

        <Section title="Quib Inc." games={quib} first={true} />
        <Section title="Mediaocre Games" games={mediaocre} />
        <Section title="Team Thorn" games={thorn} />
        <Section title="Other" games={other} />
    </section>;
}