import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Arabic, Noto_Sans_Hebrew } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { DirectionProvider } from "@/components/ui/direction";

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['latin'],
  variable: '--font-arabic'
});

const notoSansHebrew = Noto_Sans_Hebrew({
  subsets: ['latin'],
  variable: '--font-hebrew',
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus - The Modern Marketplace",
  description: "Connect with trusted sellers and discover amazing products on Nexus, the modern marketplace platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${notoSansArabic.variable} ${notoSansHebrew.variable} antialiased bg-background`} suppressHydrationWarning dir="ltr">
      <body

      >
        <DirectionProvider direction="ltr">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </DirectionProvider>
      </body>
    </html>
  );
}
