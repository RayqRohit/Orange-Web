import type { Metadata } from "next";
import "./globals.css";
import ScrollIndicator from "@/components/ScrollIndicator";
import GlobalAnimations from "@/components/GlobalAnimations";

export const metadata: Metadata = {
  title: {
    default: "Ironwall AI | AI Security",
    template: "%s | Ironwall AI",
  },
  description:
    "Ironwall AI inspects every prompt, tool call, and LLM output in real time - blocking prompt injections, data leaks, and jailbreaks before they reach production.",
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
    type: "website",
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
      </head>
      <body className="antialiased selection:bg-[#ff7114] selection:text-black">
        {children}
        <GlobalAnimations />
        <ScrollIndicator />
      </body>
    </html>
  );
}
