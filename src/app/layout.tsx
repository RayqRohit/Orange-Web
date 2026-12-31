import type { Metadata } from "next";
import "./globals.css";
import ScrollIndicator from "@/components/ScrollIndicator";
import GlobalAnimations from "@/components/GlobalAnimations";
import SmoothScroll from "@/components/SmoothScroll";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ironwall.ai";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Ironwall AI",
      url: SITE_URL,
      logo: `${SITE_URL}/images/ironwall-logo.webp`,
      sameAs: ["https://www.linkedin.com/"],
    },
    {
      "@type": "SoftwareApplication",
      name: "Ironwall AI Firewall",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Cloud, Kubernetes, In-VPC",
      description:
        "Real-time AI security firewall that inspects every prompt, tool call, and LLM output for prompt injections, secret leaks, and jailbreaks.",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ironwall AI | AI Security",
    template: "%s | Ironwall AI",
  },
  description:
    "Ironwall AI inspects every prompt, tool call, and LLM output in real time - blocking prompt injections, data leaks, and jailbreaks before they reach production.",
  keywords: [
    "AI firewall",
    "prompt injection defense",
    "LLM security",
    "AI guardrails",
    "AI red teaming",
    "secret redaction",
    "OWASP LLM Top 10",
    "Ironwall AI",
  ],
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/assets/favicon.png?v=2", type: "image/png" },
    ],
    apple: "/assets/favicon.png?v=2",
  },
  openGraph: {
    title: "Ironwall AI | AI Security",
    description:
      "Ironwall AI inspects every prompt, tool call, and LLM output in real time - blocking prompt injections, data leaks, and jailbreaks before they reach production.",
    url: SITE_URL,
    siteName: "Ironwall AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-overview-cover.webp",
        width: 1200,
        height: 630,
        alt: "Ironwall AI — The AI Firewall for Production",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ironwall AI | AI Security",
    description:
      "Ironwall AI inspects every prompt, tool call, and LLM output in real time - blocking prompt injections, data leaks, and jailbreaks before they reach production.",
    images: ["/images/hero-overview-cover.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/Rhymes-Display-Light.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/InterDisplay-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/InterDisplay-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/AeonikFonoVF-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/MartianMono-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/images/hero-bg-opt.webp"
          as="image"
          type="image/webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="antialiased selection:bg-[#ff7114] selection:text-black">
        <SmoothScroll />
        {children}
        <GlobalAnimations />
        <ScrollIndicator />
      </body>
    </html>
  );
}
