import type { Metadata } from "next";
import GameGrid from "@/components/game-grid";
import { games } from "@/lib/games";

export const metadata: Metadata =
{
    title: "Games",
    description: "Browse games produced by Quib Inc. and co.",
};

export default function GamesPage()
{
    return <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-12 border-b-2 border-ink pb-9">
            <h1 className="heading-text">Project Games</h1>
            <p className="body-text">
                Browse games produced by Quib Inc. and co.
            </p>
        </div>
        <GameGrid games={games} />
    </section>;
}