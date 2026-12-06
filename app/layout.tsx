import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import { DATA } from "@/data/resume";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: { default: DATA.name, template: `%s | ${DATA.name}` },
  description: DATA.summary,
  openGraph: { title: DATA.name, description: DATA.description, url: DATA.url, siteName: DATA.name, locale: "en_IN", type: "website", images: [DATA.avatar] },
  twitter: { card: "summary", title: DATA.name, description: DATA.description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} min-h-screen pb-28 font-sans`}>
        <ThemeProvider>
          <main className="mx-auto max-w-2xl px-6 py-12 sm:py-24">{children}</main>
          <Navbar />
        </ThemeProvider>
      </body>
    </html>
  );
}
