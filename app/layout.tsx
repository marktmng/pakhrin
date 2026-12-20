import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import { preconnect, preload } from "react-dom";

import "./globals.css";

import VisualEffects from "@/components/ui/VisualEffects";

const appUrl =
  process.env.NEXT_PUBLIC_APP_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : undefined);

const description =
  "Pakhreen builds software, cloud systems, AI automation, ecommerce platforms, and refined digital experiences.";

export const metadata: Metadata = {
  metadataBase: appUrl
    ? new URL(appUrl)
    : undefined,
  title: {
    default: "Pakhreen",
    template: "%s | Pakhreen",
  },
  description,
  applicationName: "Pakhreen",
  openGraph: {
    type: "website",
    siteName: "Pakhreen",
    title: "Pakhreen",
    description,
    url: appUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    title: "Pakhreen",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E120E",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  preload("/fonts/inter/inter-latin.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  preconnect("https://pub-eab1a46333574948b55182f6d86cdd87.r2.dev", {
    crossOrigin: "anonymous",
  });

  return (
    <ClerkProvider>
      <html
        lang="en"
        data-scroll-behavior="smooth"
        className="h-full antialiased"
        suppressHydrationWarning
      >
        <body className="min-h-screen font-sans">
          <VisualEffects />

          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
