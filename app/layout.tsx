import type { Metadata } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import "./globals.css";

const bpgFont = localFont({
  src: "../public/bpg_quadrosquare_caps_2013.ttf",
  variable: "--font-primary",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GoFood",
  description: "B2B Food Platform — Increase Restaurant Sales",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const lang = headersList.get("x-lang") ?? "ka";

  return (
    <html lang={lang} className={`${bpgFont.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
