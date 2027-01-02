import Link from "next/link";

export default function Card({ link, name, cover, priority = false }: { link: string, name: string, cover: string, priority?: boolean })
{
    return <Link href={link} className="panel font-display p-0!">
        <div className="border-b-2 border-ink px-1 py-1">
            <span className="truncate font-display text-base leading-none">{name}</span>
        </div>
        <div className="aspect-video overflow-hidden bg-line">
            <img className="h-full w-full object-cover" src={cover} alt={`${name} cover`}
            loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding={priority ? "sync" : "async"}/>
        </div>
    </Link>;
}
