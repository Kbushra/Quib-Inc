import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import Card from "@/components/card";

export const metadata: Metadata =
{
    title: "Projects",
    description: "Check out our websites, apps, and whatever else fits in.",
};

export default function ProjectsPage()
{
    return <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-12 border-b-2 border-ink pb-9">
            <h1 className="heading-text">Projects</h1>
            <p className="body-text">
                Check out our websites, apps, and whatever else fits in.
            </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project) => <Card key={project.href} link={project.href} name={project.name} cover={project.image} />)}
        </div>
    </section>;
}
