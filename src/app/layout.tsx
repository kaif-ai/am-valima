import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Lato } from "next/font/google";
import { CONTENT } from "@/lib/content";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: CONTENT.seo.title,
  description: CONTENT.seo.description,
  openGraph: {
    title: CONTENT.seo.title,
    description: CONTENT.seo.description,
    type: "website",
    images: [
      {
        url: CONTENT.seo.ogImage,
        width: 1200,
        height: 630,
        alt: CONTENT.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: CONTENT.seo.title,
    description: CONTENT.seo.description,
    images: [CONTENT.seo.ogImage],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: CONTENT.seo.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lato.variable} ${amiri.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#5a1627]/15 selection:text-[#5a1627]">
        {children}
      </body>
    </html>
  );
}
