import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./components/LanguageContext";
import { SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Cymurghs | Herkes İçin Robotik",
  description:
    "Cymurghs, Türkiye'nin bağımsız FRC robotik takımı. Robotik, STEM eğitimi ve gençlerin mühendislik projelerini keşfedin.",
  applicationName: "Team Cymurghs",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Cymurghs",
    title: "Cymurghs | Herkes İçin Robotik",
    description:
      "Türkiye'nin bağımsız FRC takımı Cymurghs; robotik, STEM eğitimi ve gençlerin mühendislik projeleri.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cymurghs FRC Robot Takımı 7466" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cymurghs | Herkes İçin Robotik",
    description:
      "Türkiye'nin bağımsız FRC takımı Cymurghs; robotik, STEM eğitimi ve gençlerin mühendislik projeleri.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-scroll-behavior="smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Figtree:ital,wght@0,300..900;1,300..900&family=Figtree:wght@200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
