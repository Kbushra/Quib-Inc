import { emails } from "@/lib/misc";
import { RateLimiter, hasValidOrigin, clean } from "@/lib/utils.js";

const rateLimiter = new RateLimiter(60000, 5, 5000);

function emailToken(email: string): string | undefined {
    if (email === emails.quib_inc) return process.env.EMAIL_KEY_AAQIB;
    if (email === emails.mediaocre_games) return process.env.EMAIL_KEY_MEDIAOCRE;
    return undefined;
}

export async function POST(request: Request) {
    if (!hasValidOrigin(request)) {
        return Response.json({ message: "Invalid request origin." }, { status: 403 });
    }

    if (rateLimiter.rateLimited(request))
    {
        return Response.json(
            { message: "Request rate limited. Please try again after 60 seconds." },
            { status: 429, headers: { "Retry-After": "60" } },
        );
    }

    let body: Record<string, unknown>;
    try { body = (await request.json()) as Record<string, unknown>; }
    catch { return Response.json({ message: "Unreadable body." }, { status: 400 }); }

    const knownEmail = body.dest === emails.quib_inc || body.dest === emails.mediaocre_games;
    if (typeof body.dest !== "string" || !knownEmail) { return Response.json({ message: "Invalid destination." }, { status: 400 }); }

    const token = emailToken(body.dest);
    if (!token)
    {
        return Response.json(
            { message: "Someone forgot to set the email token... Email us directly instead." },
            { status: 503 },
        );
    }

    const name = clean(body.name, 100);
    const email = clean(body.email, 254);
    const subject = clean(body.subject, 100);
    const content = clean(body.content, 1500, true);

    if (!name || !content) {
        return Response.json({ message: "Name and message are required." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return Response.json({ message: "Please enter a valid email." }, { status: 400 });
    }

    try
    {
        const response = await fetch("https://postmail.invotes.com/send", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                access_token: token,
                subject: subject || `Message from ${name}`,
                text: `Message from ${name} <${email}>:\n\n${content}`,
            }),
        });

        if (!response.ok) {
            return Response.json({ message: "Postmail is unavailable. Please try again." }, { status: 502 });
        }

        return Response.json({ message: "Message sent." }, { status: 200 });
    }
    catch { return Response.json({ message: "Could not reach postmail. Please try again." }, { status: 502 }); }
}