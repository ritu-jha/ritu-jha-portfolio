import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ritu-jha.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ritu Jha | Software Engineer 2 at Microsoft, AI Infrastructure",
  description:
    "Ritu Jha, Software Engineer 2 at Microsoft, builds the infrastructure that runs AI at scale: LLM inference, GPU capacity and distributed control planes at Microsoft Azure AI. Previously LinkedIn.",
  keywords: ["Ritu Jha", "Software Engineer", "AI Infrastructure", "LLM Inference", "Model Serving", "Microsoft Azure AI", "Distributed Systems"],
  authors: [{ name: "Ritu Jha" }],
  openGraph: {
    title: "Ritu Jha | Software Engineer 2 at Microsoft, AI Infrastructure",
    description: "Building the infrastructure that runs AI at scale. LLM inference, GPU capacity and distributed systems at Microsoft Azure AI.",
    url: siteUrl,
    siteName: "Ritu Jha",
    images: [{ url: "/ritu.jpg", width: 800, height: 800, alt: "Ritu Jha" }],
    type: "website",
  },
  twitter: { card: "summary", title: "Ritu Jha | Software Engineer 2 at Microsoft", images: ["/ritu.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#060a18", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
