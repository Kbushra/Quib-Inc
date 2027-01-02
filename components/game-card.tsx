import Link from "next/link";
import type { Game } from "@/lib/games";

export default function GameCard({ game, priority = false }: { game: Game; priority?: boolean })
{
    return <Link href={`/games/${game.slug}`} className="panel font-display p-0!">
        <div className="border-b-2 border-ink px-1 py-1">
            <span className="truncate font-display text-base leading-none">{game.name}</span>
        </div>
        <div className="aspect-video overflow-hidden bg-line">
            <img className="h-full w-full object-cover" src={game.cover} alt={`${game.name} cover`}
            loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding={priority ? "sync" : "async"}/>
        </div>
    </Link>;
}
