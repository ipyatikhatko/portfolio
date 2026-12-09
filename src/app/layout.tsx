import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import SiteFooter from "@/components/site-footer";
import { profile, siteUrl } from "@/lib/profile";
import { NavigationProvider } from "@/providers/navigation";
const display = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const text = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Ilya Pyatikhatko — Creative Developer & Product Builder",
    template: "%s | Ilya Pyatikhatko",
  },
  description:
    "Creative developer and product builder in Kyiv. Expressive interfaces, real-time systems and full-stack delivery, backed by 6+ years of engineering experience.",
  authors: [{ name: profile.name }],
  creator: profile.name,
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: "Ilya Pyatikhatko — Creative Developer & Product Builder",
    description:
      "Creative code. Real products. Interfaces, systems and everything in between.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ilya Pyatikhatko — Creative developer and product builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ilya Pyatikhatko — Creative Developer & Product Builder",
    description: "Creative code. Real products.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  other: { "page-type": "service", "site-kind": "other" },
};
export const viewport: Viewport = { themeColor: "#101012" };
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    ...(siteUrl ? { url: siteUrl } : {}),
    email: profile.email,
    sameAs: [profile.github, profile.telegram],
    homeLocation: { "@type": "Place", name: "Kyiv, Ukraine" },
    knowsAbout: [
      "Frontend architecture",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "FastAPI",
      "SaaS",
      "Technical leadership",
    ],
  };
  return (
    <NavigationProvider>
      <html
        lang="en"
        suppressHydrationWarning
        data-type="service"
        data-radius="soft"
        data-buttons="solid"
        className={`${display.variable} ${text.variable}`}
      >
        <body>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Navbar />
          {children}
          <SiteFooter />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(person).replace(/</g, "\\u003c"),
            }}
          />
        </body>
      </html>
    </NavigationProvider>
  );
}
