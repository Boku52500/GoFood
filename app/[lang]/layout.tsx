import type { Metadata } from "next";
import { notFound } from "next/navigation";
import translations, { locales, type Lang } from "@/lib/translations";

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as Lang)) return {};

  const t = translations[lang as Lang];

  return {
    title: t.meta.title,
    description: t.meta.description,
    metadataBase: new URL("https://gofood.ge"),
    alternates: {
      canonical: `https://gofood.ge/${lang}`,
      languages: {
        ka: "https://gofood.ge/ka",
        en: "https://gofood.ge/en",
      },
    },
    openGraph: {
      title: t.meta.ogTitle,
      description: t.meta.description,
      url: `https://gofood.ge/${lang}`,
      siteName: "GoFood",
      locale: lang === "ka" ? "ka_GE" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.ogTitle,
      description: t.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!locales.includes(lang as Lang)) notFound();
  return <>{children}</>;
}
