import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "../../public/assets/motion/motion.css";
import "./globals.css";
import Navbar from "@/components/navbar";
import SiteFooter from "@/components/site-footer";
import PageMotion from "@/components/page-motion";
import { profile, siteUrl } from "@/lib/profile";
import { ViewTransitions } from "next-view-transitions";
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});
const text = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Ilya Pyatikhatko — Full-stack Software Engineer",
    template: "%s | Ilya Pyatikhatko",
  },
  description:
    "Full-stack software engineer in Kyiv with 6+ years of experience. Frontend architecture, React, Next.js, real-time SaaS, technical leadership, and product delivery.",
  authors: [{ name: profile.name }],
  creator: profile.name,
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: "Ilya Pyatikhatko — Full-stack Software Engineer",
    description:
      "Frontend architecture. Full-stack delivery. 6+ years building web applications and SaaS products.",
    images: [
      {
        url: "/share.png",
        width: 1200,
        height: 630,
        alt: "Ilya Pyatikhatko — Full-stack software engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ilya Pyatikhatko — Full-stack Software Engineer",
    description: "Frontend architecture and full-stack product delivery.",
    images: ["/share.png"],
  },
  robots: { index: true, follow: true },
  other: { "page-type": "service", "site-kind": "other" },
};
export const viewport: Viewport = { themeColor: "#eef0f3" };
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
    <ViewTransitions>
      <html
        lang="en"
        suppressHydrationWarning
        data-type="service"
        data-radius="soft"
        data-buttons="solid"
        className={`${display.variable} ${text.variable}`}
      >
        <head>
          <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)" }} />
        </head>
        <body>
          {/* service; cool-grey-cobalt; Bricolage Grotesque/Figtree; word hero; space rhythm; word-highlight moment. */}
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Navbar />
          {children}
          <SiteFooter />
          <PageMotion />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(person).replace(/</g, "\\u003c"),
            }}
          />
        </body>
      </html>
    </ViewTransitions>
  );
}
