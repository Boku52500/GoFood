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
  icons: {
    icon: "/logo-fav.png",
    shortcut: "/logo-fav.png",
    apple: "/logo-fav.png",
  },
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
      <head>
        <link rel="icon" type="image/png" href="/logo-fav.png" />
        <link rel="shortcut icon" type="image/png" href="/logo-fav.png" />
        <link rel="apple-touch-icon" href="/logo-fav.png" />
      </head>
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
