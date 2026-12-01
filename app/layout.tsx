import type { Metadata } from "next";
import { Amiri, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ScrollReveal } from "@/components/ScrollReveal";

/**
 * Legacy loaded these families from Google Fonts in every HTML <head>. The
 * Next.js migration dropped that link, so every serif heading fell back to
 * Georgia and rendered synthetic bold. next/font self-hosts the files at build
 * time, keeping rendered weight identical on desktop and mobile.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-amiri",
  display: "swap",
});

import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Pondok Pesantren Daar el-Qolam",
  description:
    "Pondok Pesantren Daar el-Qolam, pesantren modern sejak 1968 di Tangerang, Banten.",
  icons: {
    icon: "/images/logo-daar-el-qolam.svg",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: "Pondok Pesantren Daar el-Qolam",
    title: "Pondok Pesantren Daar el-Qolam",
    description:
      "Pondok Pesantren Daar el-Qolam, pesantren modern sejak 1968 di Jayanti, Tangerang, Banten.",
    images: [
      {
        url: "/images/DJI_0866 (2)-2.webp",
        width: 1920,
        height: 1080,
        alt: "Panorama Pondok Pesantren Daar el-Qolam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pondok Pesantren Daar el-Qolam",
    description:
      "Pondok Pesantren Daar el-Qolam, pesantren modern sejak 1968 di Jayanti, Tangerang, Banten.",
    images: ["/images/DJI_0866 (2)-2.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${jakarta.variable} ${amiri.variable}`}
    >
      <body className="dq-bg-animated">
        <SiteHeader />
        <ScrollReveal />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
