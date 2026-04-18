import { notFound } from "next/navigation";
import translations, { locales, type Lang } from "@/lib/translations";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhatWeDo from "@/components/WhatWeDo";
import Benefits from "@/components/Benefits";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LandingPage({ params }: Props) {
  const { lang } = await params;
  if (!locales.includes(lang as Lang)) notFound();

  const t = translations[lang as Lang];

  return (
    <>
      <StructuredData lang={lang} />
      <Header lang={lang as Lang} t={t.nav} />
      <main>
        <Hero t={t.hero} />
        <WhatWeDo t={t.whatWeDo} />
        <Benefits t={t.benefits} />
        <HowItWorks t={t.howItWorks} />
        <WhyChooseUs t={t.whyUs} />
        <FAQ t={t.faq} />
        <CTASection t={t.cta} />
        <ContactForm t={t.contactForm} />
      </main>
      <Footer
        lang={lang as Lang}
        t={t.footer}
        nav={t.nav}
        contact={{ email: t.cta.email, phone: t.cta.phone }}
      />
    </>
  );
}
