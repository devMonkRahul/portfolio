import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const SITE_URL = "https://therahul.xyz";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rahul Pal — Full Stack AI Engineer",
    template: "%s | Rahul Pal",
  },
  description:
    "Full Stack AI Engineer based in Kolkata, India — building AI/ML systems, full-stack web apps, and developer tools with React, Next.js, Python, and modern machine learning.",
  keywords: [
    "Rahul Pal",
    "Full Stack AI Engineer",
    "AI Engineer",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Python",
    "Machine Learning",
    "Computer Vision",
    "YOLO",
    "Kolkata",
    "Portfolio",
  ],
  authors: [{ name: "Rahul Pal", url: "https://github.com/devMonkRahul" }],
  creator: "Rahul Pal",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Rahul Pal",
    title: "Rahul Pal — Full Stack AI Engineer",
    description:
      "Building AI/ML systems, full-stack web apps, and developer tools with React, Next.js, and Python.",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Rahul___Pal",
    title: "Rahul Pal — Full Stack AI Engineer",
    description:
      "Building AI/ML systems, full-stack web apps, and developer tools.",
    images: ["/opengraph-image.png"],
  },
  alternates: { canonical: SITE_URL },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <Providers>
          <a
            href="#home"
            className="sr-only rounded-md bg-accent px-4 py-2 text-accent-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100]"
          >
            Skip to content
          </a>
          {children}
        </Providers>
      </body>
    </html>
  );
}
