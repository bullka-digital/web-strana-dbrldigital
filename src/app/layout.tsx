import type { Metadata } from "next";
import { Barlow, Montserrat, Raleway } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "700", "800"],
});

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr"
      className={`${barlow.variable} ${montserrat.variable} ${raleway.variable} h-full antialiased`}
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
