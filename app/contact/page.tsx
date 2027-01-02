import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { emails, socials } from "@/lib/misc";

export const metadata: Metadata =
{
    title: "Contact",
    description: "Contact us through socials or send an email using the forms."
};

export default function ContactPage()
{
    return <section className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <div className="mb-12 border-b-2 border-ink pb-9">
            <h1 className="heading-text">Contact Quib Inc.</h1>
            <p className="body-text">
                Contact us through socials or send an email using the forms.
            </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
            <ContactForm destination={emails.quib_inc} label="Contact Quib Inc." />
            <ContactForm destination={emails.mediaocre_games} label="Contact Mediaocre Games" />
        </div>

        <div className="mt-12 grid gap-8 border-t-2 border-ink pt-12 md:grid-cols-2">
            <div>
                <h2 className="text-2xl">Email</h2>
                <ul className="mt-5 flex flex-col gap-3 text-sm text-muted">
                    <li>
                        Quib Inc: <a href={`mailto:${emails.quib_inc}`} className="link">{emails.quib_inc}</a>
                    </li>
                    <li>
                        Mediaocre Games: <a href={`mailto:${emails.mediaocre_games}`} className="link">{emails.mediaocre_games}</a>
                    </li>
                </ul>
            </div>
        </div>
    </section>;
}
