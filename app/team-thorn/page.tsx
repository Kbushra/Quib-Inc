import type { Metadata } from "next";
import Card from "@/components/card";
import { games } from "@/lib/games";

export const metadata: Metadata =
{
    title: "Team Thorn",
     description: "An organisation working mainly on Floweytale.",
};

export default function TeamThornPage()
{
    const teamGames = games.filter((game) => game.studio === "team-thorn");

    return <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-12 border-b-2 border-ink pb-9">
            <h1 className="heading-text">Team Thorn</h1>
            <p className="body-text">
                An organisation working mainly on Floweytale.
            </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
                <h2 className="text-3xl">Floweytale</h2>
                <p className="body-text">
                    Team Thorn is a relatively large indie team, with a variety of talented artists, musicians and programmers.
                </p>
                <p className="body-text">
                    Their main project is Floweytale, a take on the RPG Undertale that acts as a prequel to the game. It follows Flowey, once the prince of the kingdom, as they slowly turn from a scared, lonely flower into a masochistic murderer who kills just to see what happens.
                </p>
                <p className="body-text">
                    Through their power of Determination, they cannot die, and so as the days pass they become more curious about what they can inflict upon the world until their morality is gone.
                </p>
                <p className="body-text">
                    Only current work available for show are small sneak-peaks into Floweytale.
                </p>
                <a className="panel centred font-display bg-accent! mt-4" href="https://floweytale.org/" target="_blank" rel="noopener noreferrer">
                    Official website
                </a>

                <img className="custom-border w-full mt-10" src="/assets/team-thorn/floweytale-battle.png" alt="Smugsworth battle" loading="lazy" />
                <img className="custom-border w-full mt-10" src="/assets/team-thorn/floweytale-castle.png" alt="Castle garden" loading="lazy" />
            </div>
            <div className="flex flex-col gap-5">
                <img className="custom-border w-full" src="/assets/team-thorn/floweytale-banner.png" alt="Floweytale banner" loading="lazy" />
            </div>
        </div>

        <div className="mt-20">
            <h1 className="heading-text">Games</h1>
            <p className="body-text mb-4">Small jam games, and perhaps Floweytale at some point.</p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamGames.map((game) =>
                <Card key={game.slug} link={`/games/${game.slug}`} name={game.name} cover={game.cover} />
            )}
            </div>
        </div>
    </section>;
}