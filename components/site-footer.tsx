'use client'

import Link from "next/link";
import { socials } from "@/lib/misc";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-night text-paper">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-5xl leading-none">Quib Inc.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="inline-flex h-11 w-11 items-center justify-center border-2 border-paper/40 bg-paper/5 transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-paper/15"
                >
                  <img src={social.icon} alt="" width={24} height={24} draggable={false} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <a className="transition-colors duration-150 hover:text-accent" href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top</a>
          </div>

          <div>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <Link href="/mediaocre" className="text-sm  text-paper/80 no-underline transition-colors duration-150 hover:text-accent">Mediaocre Games</Link>
              </li>
              <li>
                <Link href="/team-thorn" className="text-sm  text-paper/80 no-underline transition-colors duration-150 hover:text-accent">Team Thorn</Link>
              </li>
              <li>
                <a href="mailto:aaqibchoudhury3@gmail.com" className="text-sm  text-paper/80 no-underline transition-colors duration-150 hover:text-accent">Email Quib Inc.</a>
              </li>
              <li>
                <a href="mailto:undertemtheshitpost@gmail.com" className="text-sm  text-paper/80 no-underline transition-colors duration-150 hover:text-accent">Email Mediaocre Games</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t-2 border-paper/20 pt-6 text-xs text-paper/60">
          <p>&copy; {new Date().getFullYear()} Quib Inc.</p>
        </div>
      </div>
    </footer>
  );
}
