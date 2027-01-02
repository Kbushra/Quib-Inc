import type { Metadata } from "next";
import MusicCard from "@/components/music-card";
import { tracks } from "@/lib/tracks";

export const metadata: Metadata =
{
    title: "Music",
    description: "Listen to tracks and OST pieces composed for our games.",
};

export default function MusicPage()
{
    const quib = tracks.filter((track) => track.studio === "quib-inc");
    const team = tracks.filter((track) => track.studio === "mediaocre-games");

    return <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-12 border-b-2 border-ink pb-9">
            <h1 className="heading-text">Project Music</h1>
            <p className="body-text">
                Listen to tracks and OST pieces composed for our games.
            </p>
        </div>

        <h2 className="text-3xl">Quib Inc.</h2>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {quib.map((track) =>
                <MusicCard key={track.youtube} track={track} />
            )}
        </div>

        <div className="mt-16 border-t-2 border-ink pt-12">
            <h2 className="text-3xl">Mediaocre Games</h2>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((track) =>
                <MusicCard key={track.youtube} track={track} />
            )}
            </div>
        </div>
    </section>;
}
