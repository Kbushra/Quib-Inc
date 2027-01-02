"use client";

import { useState } from "react";

type Values = { name: string, email: string, subject: string, content: string }
type Field = { key: keyof Values; label: string; type?: string; multiline?: boolean };

function FormField({ field, values, errors, update }: { field: Field, values: Values, errors: Values, update: (field: keyof Values, value: string) => void })
{
    return <div key={field.key} className="flex flex-col">
        <label htmlFor={`field-${field.key}`} className="text-sm  text-muted">
            {field.label}
        </label>

        {field.multiline ?
        (
            <textarea
            id={`field-${field.key}`}
            name={field.key}
            rows={5}
            value={values[field.key]}
            onChange={(event) => update(field.key, event.target.value)}
            aria-invalid={Boolean(errors[field.key])}
            aria-describedby={errors[field.key] ? `error-${field.key}` : undefined}
            className="w-full resize-y border-2 border-ink bg-paper px-3 py-3 text-sm shadow-[3px_3px_0_0_var(--color-line)] focus:border-accent focus:outline-none"
            />
        )
        :
        (
            <input
            id={`field-${field.key}`}
            name={field.key}
            type={field.type ?? "text"}
            value={values[field.key]}
            onChange={(event) => update(field.key, event.target.value)}
            aria-invalid={Boolean(errors[field.key])}
            aria-describedby={errors[field.key] ? `error-${field.key}` : undefined}
            className="w-full border-2 border-ink bg-paper px-3 py-3 text-sm shadow-[3px_3px_0_0_var(--color-line)] focus:border-accent focus:outline-none"
            />
        )}

        <p id={`error-${field.key}`} role="alert" className="text-xs text-accent-ink">
            {errors[field.key]}
        </p>
    </div>
}

export default function ContactForm({ destination, label }: { destination: string, label: string })
{
    const defaultValues = { name: "", email: "", subject: "", content: "" };
    const [values, setValues] = useState<Values>(defaultValues);
    const [errors, setErrors] = useState<Values>(defaultValues);
    const [status, setStatus] = useState<"idle" | "sending">("idle");
    const [message, setMessage] = useState("");

    const update = (field: keyof Values, value: string): void =>
    {
        setValues((current) => ({ ...current, [field]: value }));
        setErrors((current) => ({ ...current, [field]: "" }));
    }

    async function submit(event: React.FormEvent<HTMLFormElement>)
    {
        event.preventDefault();

        const newErrors: Values = defaultValues;
        let hasError: boolean = false;
        if (!values.name.trim()) { newErrors.name = "Please enter your name."; hasError = true; }
        if (!values.email.trim()) { newErrors.email = "Please enter your email."; hasError = true; }
        if (!values.content.trim()) { newErrors.content = "Please enter a message."; hasError = true; }

        const email = values.email.trim();
        if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) { newErrors.email = "Please enter a valid email."; hasError = true; }

        setErrors(newErrors);
        if (hasError) return;

        setStatus("sending");
        setMessage("");
        try
        {
            const response = await fetch("/api/contact",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...values, dest: destination }),
            });
            const data = (await response.json()) as { message?: string };
            if (!response.ok) throw new Error(data.message ?? "Backend problem.");
            
            setStatus("idle");
            setMessage("Message sent.");
            setValues({ name: "", email: "", subject: "", content: "" });
        }
        catch (error)
        {
            setStatus("idle");
            setMessage(error instanceof Error ? error.message : "Backend problem.");
        }
    }

    const fields: Field[] =
    [
        { key: "name", label: "Name" },
        { key: "email", label: "Email", type: "email" },
        { key: "subject", label: "Subject (optional)" },
        { key: "content", label: "Message", multiline: true },
    ];

    return (
        <form onSubmit={submit} noValidate className="flex flex-col gap-5 border-2 border-ink bg-paper p-6 shadow-pixel sm:p-8">
            <p className="font-display text-xl ">{label}</p>
            {fields.map((field, i) => <FormField key={i} field={field} values={values} errors={errors} update={update} />)}

            <button className="self-start border-2 border-ink bg-accent px-6 py-3 font-display text-base text-ink shadow-pixel transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-pixel-lg active:translate-y-0 disabled:cursor-wait disabled:opacity-60"
            type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send message"}
            </button>

            <p role="status" aria-live="polite" className="text-sm text-mint">
                {message}
            </p>
        </form>
    );
}
