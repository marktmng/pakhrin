import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { preload } from "react-dom";

import "./globals.css";

import VisualEffects from "@/components/ui/VisualEffects";

export const metadata: Metadata = {
  title: "Pakhreen",
  description:
    "Software engineering company specializing in web and mobile applications.",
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
