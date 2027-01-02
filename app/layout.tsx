import type { Metadata, Viewport } from "next";
import { DM_Sans, Pixelify_Sans } from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "./_style/style.css";

const pixel = Pixelify_Sans
({
    subsets: ["latin"],
    variable: "--font-pixelify",
    display: "swap"
});

const bodyFont = DM_Sans
({
    subsets: ["latin"],
    variable: "--font-dm",
    display: "swap"
});

const desc = "A website for giving updates on Quib Inc. and affiliated groups like Mediaocre Games and Team Thorn.";
export const metadata: Metadata =
{
    metadataBase: new URL("https://quibinc.dpdns.org"),
    title:
    {
        default: "Quib Inc.",
        template: "%s | Quib Inc.",
    },
    description: desc,
    openGraph:
    {
        type: "website",
        siteName: "Quib Inc.",
        title: "Quib Inc.",
        description: desc,
        images: ["/og-image.png"],
    },
    twitter:
    {
        card: "summary_large_image",
        title: "Quib Inc.",
        description: desc,
        images: ["/og-image.png"],
    },
    icons: { icon: "/favicon.apng" },
};

export const viewport: Viewport =
{
    themeColor: "#f7f2e8",
    colorScheme: "light"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${pixel.variable} ${bodyFont.variable}`}>
            <body className="min-h-screen">
                <SiteHeader />
                <main id="main">{children}</main>
                <SiteFooter />
            </body>
        </html>
    );
}
