import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bossom | Portable Power for Life Everywhere",
  description: "Explore Bossom portable energy solutions for home backup, outdoor adventures, remote work and life beyond the grid.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Bossom Portable Power",
    description: "Power what matters. Wherever life goes.",
    type: "website",
    images: [{ url: "/og.png", width: 1680, height: 945, alt: "Bossom portable power at camp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bossom Portable Power",
    description: "Power what matters. Wherever life goes.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" translate="no"><body>{children}</body></html>;
}
