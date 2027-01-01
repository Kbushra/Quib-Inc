"use client";

import type { Track } from "@/lib/tracks";

export default function MusicCard({ track }: { track: Track }) {
    return (
        <div className="panel p-0!">
            <div className="flex items-center justify-between gap-3 border-b-2 border-ink px-1 py-2">
                <span className="truncate font-display text-base leading-none">{track.title}</span>
                <span className="shrink-0 text-[10px]  text-muted">{track.composer}</span>
            </div>
            <div className="aspect-video overflow-hidden bg-night">
                <iframe className="h-full w-full border-0" src={`https://www.youtube-nocookie.com/embed/${track.youtube}`}
                allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                title={`${track.title} from ${track.game}`}/>
            </div>
        </div>
    );
}
