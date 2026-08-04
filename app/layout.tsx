import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  const protocol = h.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  const image = `${protocol}://${host}/og.png`;
  return {
    title: "Boossom | Portable Power for Life Everywhere",
    description: "Explore Boossom portable energy solutions for home backup, outdoor adventures, remote work and life beyond the grid.",
    icons: { icon: "/favicon.svg" },
    openGraph: { title: "Boossom Portable Power", description: "Power what matters. Wherever life goes.", type: "website", images: [{ url: image, width: 1680, height: 945, alt: "Boossom portable power at camp" }] },
    twitter: { card: "summary_large_image", title: "Boossom Portable Power", description: "Power what matters. Wherever life goes.", images: [image] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
