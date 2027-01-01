import type { ReactNode } from "react";

export default function SectionHeading({ children, note }: { children: ReactNode; note?: string }) {
    return (
        <div className="mb-10">
            <h2 className="heading-text">{children}</h2>
            {note && <p className="body-text">{note}</p>}
        </div>
    );
}
