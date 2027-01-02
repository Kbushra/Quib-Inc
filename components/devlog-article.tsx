import type { DevlogPost } from "@/lib/devlogs";

export default function DevlogArticle({ post }: { post: DevlogPost }) {
    return (
        <article className="border-2 border-ink bg-paper shadow-pixel">
            <header className="flex flex-wrap items-center gap-3 border-b-2 border-ink px-5 py-4 sm:px-8">
                <span className="bg-accent-soft px-2 py-1 text-[11px] ">{post.date}</span>
            </header>
            <div className="px-5 py-9 sm:px-8">
                <h2 className="text-3xl sm:text-4xl">{post.title}</h2>
                <p className="mt-3 font-display text-xl text-accent-ink">{post.tagline}</p>
                <div className="mt-8 flex max-w-3xl flex-col gap-6">
                    {post.body}
                </div>
            </div>
        </article>
    );
}