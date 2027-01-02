"use client";

import { useEffect, useState } from "react";
import Card from "@/components/card";
import type { Game } from "@/lib/games";
import { shuffle } from "@/lib/utils";

export default function FeaturedGames({ games }: { games: Game[] })
{
    const [shown, setShown] = useState<Game[]>([]);

    useEffect(() => {
        setShown(shuffle(games).slice(0, 4));
    }, []);

    return (
        <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {shown.map((game) => <Card key={game.slug} link={`/games/${game.slug}`} name={game.name} cover={game.cover} />)}
        </div>
    );
}
