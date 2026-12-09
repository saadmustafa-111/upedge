import type { Metadata, Viewport } from "next";
import { Karla, Cormorant_Garamond } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { StructuredData } from "@/components/StructuredData";

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://upedgetechnologies.shop"),
  title: {
    default: "UpEdge Technologies | Security, CCTV & Software Solutions in Pakistan",
    template: "%s | UpEdge Technologies",
  },
  description:
    "UpEdge Technologies provides premium Security & Surveillance (CCTV), Software Solutions, Access Control, and digital systems across Pakistan. Professional security cameras installer in Abbottabad, Islamabad, Lahore, Rawalpindi, Karachi & major cities. Expert installation, maintenance, and support for homes and businesses.",
  keywords: [
    "UpEdge Technologies",
    "upedgetechnologies",
    "CCTV installation Pakistan",
    "security cameras Pakistan",
    "surveillance systems",
    "software solutions Pakistan",
    "IP cameras",
    "access control systems",
    "POS software",
    "business management software",
    "security solutions Lahore",
    "CCTV Lahore",
    "software solutions Lahore",
    "security cameras installer Abbottabad",
    "CCTV installation Abbottabad",
    "software solutions Abbottabad",
    "security cameras Islamabad",
    "CCTV Islamabad",
    "security cameras Rawalpindi",
    "CCTV Rawalpindi",
    "security cameras Karachi",
    "software solutions Karachi",
    "security cameras Peshawar",
    "CCTV Peshawar",
    "security cameras Faisalabad",
    "security cameras Multan",
    "CCTV camera installation services Pakistan",
    "professional security camera installer",
    "best CCTV company Pakistan",
    "business software services Pakistan",
  ],
  authors: [{ name: "UpEdge Technologies" }],
  creator: "UpEdge Technologies",
  publisher: "UpEdge Technologies",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://upedgetechnologies.shop",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://upedgetechnologies.shop",
    siteName: "UpEdge Technologies",
    title: "UpEdge Technologies | Security, CCTV & Software Solutions in Pakistan",
    description:
      "Premium Security & Surveillance (CCTV), Software Solutions, Access Control, and digital systems in Pakistan. Expert installation, maintenance, and support.",
    images: [
      {
        url: "/upedge.png",
        width: 1200,
        height: 630,
        alt: "UpEdge Technologies - Security & Software Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UpEdge Technologies | Security, CCTV & Software Solutions",
    description:
      "Premium Security & Surveillance (CCTV), Software Solutions, Access Control, and digital systems in Pakistan.",
    images: ["/upedge.png"],
    creator: "@upedgetech",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "icon",
        url: "/favicon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  },
  manifest: "/manifest.json",
  verification: {
    google: "d78fbfd6c3df97aa",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DEXSPE7EQX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DEXSPE7EQX', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
        <StructuredData />
      </head>
      <body className={`${karla.variable} ${cormorantGaramond.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="upedge-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
