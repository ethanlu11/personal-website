import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { site } from "@/content";
import "./globals.css";

// One family for everything; the wdth axis gives the wide, heavy name and headings.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1428",
};

// Dark is the default. A saved choice (lib/theme-client.ts) is applied before
// first paint so the page never flashes the wrong theme.
const themeScript = `try{if(localStorage.getItem("theme")==="light"){var r=document.documentElement;r.classList.remove("dark");r.dataset.themePref="light"}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme-pref="gray" className={`dark ${archivo.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
