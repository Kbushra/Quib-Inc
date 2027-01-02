"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/lib/misc";

export default function SiteHeader() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    return (
        <header className="relative z-50 border-b-2 border-ink bg-paper">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
                <Link href="/" onClick={() => setOpen(false)} className="group flex items-center gap-3 no-underline">
                    <img className="h-8 w-8 shrink-0" src="/favicon.apng" aria-hidden="true" />
                    <span className="flex flex-col">
                        <span className="font-display text-2xl leading-none">Quib Inc.</span>
                        <span className="mt-1 text-xs leading-none text-muted">Games, Music, Websites</span>
                    </span>
                </Link>

                <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
                {
                    navLinks.map((link) =>
                    {
                        const active = pathname === link.href || pathname.startsWith(`${link.href}/`);

                        return <Link className={`link text-sm ${active ? "underline!" : "no-underline!"}`}
                        key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
                            {link.label}
                        </Link>;
                    })
                }
                </nav>

                <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="flex lg:hidden h-11 w-11 items-center justify-center border-2 border-ink bg-paper hover:-translate-y-0.5 active:translate-y-0"
                >
                    <span className="relative block h-4 w-5" aria-hidden="true">
                        <span className={`absolute left-0 block h-[2px] w-full bg-ink ${open ? "top-[7px] rotate-45" : "top-0"}`} />
                        <span className={`absolute left-0 top-[7px] block h-[2px] w-full bg-ink ${open ? "opacity-0" : "opacity-100"}`} />
                        <span className={`absolute left-0 block h-[2px] w-full bg-ink ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
                    </span>
                </button>
            </div>

            {open &&
            <nav id="mobile-menu" aria-label="Mobile navigation" className="block lg:hidden border-t-2 border-ink bg-canvas px-5 py-6">
                <ul className="mx-auto flex max-w-6xl flex-col gap-1 border-t-2 border-line">
                    {navLinks.map((link, index) => (
                    <li key={link.href}>
                        <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-4 border-b-2 border-line py-3 font-display text-2xl no-underline transition-colors duration-150 hover:text-accent-ink"
                        >
                        <span className="font-body text-xs text-accent-ink" aria-hidden="true">0{index + 1}</span>
                        {link.label}
                        </Link>
                    </li>
                    ))}
                </ul>
            </nav>}
        </header>
    );
}
