import Link from "next/link";
import { PixelScene } from "@/components/pixel-decor";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-start justify-center px-5 py-20 sm:px-8">
      <h1 className="mt-8 text-5xl sm:text-6xl">Page not found!</h1>
      <p className="mt-4 text-lg text-muted">
        Use the menubar to go back to an existing page.
      </p>
    </section>
  );
}
