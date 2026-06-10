import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import CustomCursor from "@/components/ui/CustomCursor";
import SplashCursor from "@/components/ui/SplashCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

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
  return (
    <ClerkProvider>
      <html
        lang="en"
        data-scroll-behavior="smooth"
        className={`${inter.variable} h-full antialiased`}
        suppressHydrationWarning
      >
        <body className="min-h-screen font-sans">
          <CustomCursor />
          <SplashCursor />

          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}