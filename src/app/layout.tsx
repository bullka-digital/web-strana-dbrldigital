import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import { preload } from "react-dom";
import "./fonts.css";
import "./globals.css";

const siteTitle =
  "Izrada poslovnih sajtova, online prodavnica i web aplikacija | DBRL DIGITAL";
const siteDescription =
  "DBRL DIGITAL izrađuje poslovne sajtove, online prodavnice i web aplikacije za firme u Srbiji. Nudimo i održavanje nakon objave.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dbrl-digital.com"),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "https://dbrl-digital.com/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://dbrl-digital.com/",
    type: "website",
    siteName: "DBRL DIGITAL",
    locale: "sr_RS",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DBRL DIGITAL – izrada poslovnih sajtova, online prodavnica i web aplikacija",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
};

// najvažniji fontovi se učitavaju odmah (tekst i naslovi, osnovna latinica)
const preloadFonts = ["/fonts/barlow-400-latin.woff2", "/fonts/montserrat-latin.woff2"];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preloadFonts.forEach((href) =>
    preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }),
  );

  return (
    <html
      lang="sr"
      className="h-full antialiased"
    >
      <GoogleTagManager gtmId="GTM-5CNRX3GP" />
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5CNRX3GP"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
