"use client";

import { useState } from "react";
import Card from "@/components/card";
import type { Game } from "@/lib/games";

const filters =
[
    { id: "all", label: "all games" },
    { id: "jam", label: "jam games" },
    { id: "prototype", label: "prototypes" },
    { id: "team", label: "team projects" },
    { id: "school", label: "school projects" }
];

type FilterId = (typeof filters)[number]["id"];

function matches(game: Game, filter: FilterId)
{
    switch (filter)
    {
        case "jam": return /jam/i.test(game.tag);
        case "prototype": return /prototype/i.test(game.tag);
        case "team": return game.studio === "mediaocre-games";
        case "school": return /school/i.test(game.tag);
    }

    return true;
}

export default function GameGrid({ games }: { games: Game[] })
{
    const [active, setActive] = useState<FilterId>("all");
    const shown = games.filter((game) => matches(game, active));

    return <div>
        <div className="mb-10 flex flex-wrap gap-3" role="group" aria-label="Filter games">
            {filters.map((filter) =>
            {
                const selected = active === filter.id;
                return (
                    <button className={`panel centred text-ink ${selected ? "bg-accent!" : "bg-paper!"}`}
                    key={filter.id} type="button" aria-pressed={selected} onClick={() => setActive(filter.id)}>
                        {filter.label}
                    </button>
                );
            })}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((game, index) => 
                <Card key={game.slug} link={`/games/${game.slug}`} name={game.name} cover={game.cover} priority={index === 0} />
            )}
        </div>
        <p aria-live="polite" className="mt-8 text-sm  text-muted">
            Showing {shown.length} of {games.length} games
        </p>
    </div>;
}
