import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost";
  const protocol = host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https";
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: {
      default: "CPTSD Helper · Oura Connection",
      template: "%s · CPTSD Helper",
    },
    description:
      "Privacy and authorization information for CPTSD Helper's optional Oura connection.",
    openGraph: {
      title: "Sleep context, handled with care.",
      description: "CPTSD Helper's private, single-user Oura connection.",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Sleep context, handled with care.",
      description: "CPTSD Helper's private, single-user Oura connection.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="site-shell">
          <header className="site-header">
            <Link className="brand" href="/" aria-label="CPTSD Helper home">
              <span className="brand-mark" aria-hidden="true">CH</span>
              <span>CPTSD Helper</span>
            </Link>
            <nav aria-label="Site navigation">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </nav>
          </header>
          {children}
          <footer>
            <p>Private by design. Built for one person.</p>
            <div>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <a href="mailto:rejohnsonil@gmail.com">Contact</a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
