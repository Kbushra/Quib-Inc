'use client'

import Link from "next/link";
import { socials } from "@/lib/misc";

export default function SiteFooter()
{
    return <footer className="mt-24 border-t-2 border-ink bg-night text-paper">
        <div className="mx-auto max-w-6xl px-5 pb-8 sm:px-8 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
            <div className="pt-4">
                <p className="font-display text-5xl text-paper leading-none">Quib Inc.</p>
                <div className="text-xs text-paper/60">
                    <p>&copy; {new Date().getFullYear()} Quib Inc.</p>
                </div>
                <div className="flex flex-wrap gap-4">
                {
                    socials.map((social) =>
                    <a
                    className="inline-flex h-11 w-11 items-center justify-center border-2 border-paper/40 bg-paper/5 hover:-translate-y-0.5 hover:bg-paper/15"
                    key={social.name}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    >
                        <img src={social.icon} alt="" width={24} height={24} draggable={false} />
                    </a>
                )}
                </div>
            </div>

            <div className="pt-1">
                <a className="link-footer" href="#"
                onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top</a>
            </div>

            <ul className="pt-4 mt-5 flex flex-col gap-3">
                <li>
                    <Link href="/mediaocre" className="link-footer">Mediaocre Games</Link>
                </li>
                <li>
                    <Link href="/team-thorn" className="link-footer">Team Thorn</Link>
                </li>
                <li>
                    <a href="mailto:aaqibchoudhury3@gmail.com" className="link-footer">Email Quib Inc.</a>
                </li>
                <li>
                    <a href="mailto:undertemtheshitpost@gmail.com" className="link-footer">Email Mediaocre Games</a>
                </li>
            </ul>
        </div>
    </footer>;
}
