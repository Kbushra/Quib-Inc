import type { Metadata } from "next";
import DevlogArticle from "@/components/devlog-article";
import { devlogs } from "@/lib/devlogs";

export const metadata: Metadata =
{
    title: "Devlog",
    description: "Get updated on what's going on."
};

export default function DevlogPage()
{
    return <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <div className="mb-12 border-b-2 border-ink pb-9">
            <h1 className="heading-text">Newsletter</h1>
            <p className="body-text">
                Get updated on what's going on.
            </p>
        </div>
        <div id="devlog" className="flex flex-col gap-10">
            {devlogs.map((post) =>
                <DevlogArticle key={post.slug} post={post} />
            )}
        </div>
    </section>;
}
