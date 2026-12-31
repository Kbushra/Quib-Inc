import type { MetadataRoute } from "next";
import { games } from "@/lib/games";

function Page(path: string, priority: number)
{
    const base = "https://quibinc.dpdns.org";
    return {
        url: `${base}${path}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority
    };
}

export default function sitemap(): MetadataRoute.Sitemap
{
    const pages = ["/games", "/music", "/projects", "/devlog", "/about", "/contact", "/mediaocre", "/team-thorn"];

    return [
        Page("", 1),
        ...pages.map((path) => Page(path, 0.7)),
        ...games.map((game) => Page(`/games/${game.slug}`, 0.6))
    ];
}
