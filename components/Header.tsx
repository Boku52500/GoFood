"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Lang, Translations } from "@/lib/translations";

type Props = {
  lang: Lang;
  t: Translations["nav"];
};

const navKeys = [
  "whatWeDo",
  "benefits",
  "howItWorks",
  "whyUs",
  "faq",
] as const;

const navAnchors: Record<(typeof navKeys)[number], string> = {
  whatWeDo: "#what-we-do",
  benefits: "#benefits",
  howItWorks: "#how-it-works",
  whyUs: "#why-us",
  faq: "#faq",
};

export default function Header({ lang, t }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const otherLang: Lang = lang === "ka" ? "en" : "ka";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link
            href={`/${lang}`}
            className="flex items-center"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Image
              src="/logo.png"
              alt="GoFood"
              width={120}
              height={40}
              className="h-9 object-contain"
              style={{ width: "auto" }}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navKeys.map((key) => (
              <a
                key={key}
                href={navAnchors[key]}
                className="text-sm text-gray-600 hover:text-red-600 transition-colors font-medium"
              >
                {t[key]}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language switcher */}
            <Link
              href={`/${otherLang}`}
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors border border-gray-200 rounded-full px-3 py-1"
            >
              {otherLang === "en" ? "EN" : "KA"}
            </Link>
            <a
              href="#cta"
              className="text-sm font-semibold bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full transition-colors"
            >
              {t.contact}
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              href={`/${otherLang}`}
              className="text-xs font-medium text-gray-500 border border-gray-200 rounded-full px-2.5 py-1"
            >
              {otherLang === "en" ? "EN" : "KA"}
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navKeys.map((key) => (
                <a
                  key={key}
                  href={navAnchors[key]}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors py-2.5 border-b border-gray-50"
                >
                  {t[key]}
                </a>
              ))}
              <a
                href="#cta"
                onClick={() => setOpen(false)}
                className="mt-2 text-sm font-semibold bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl transition-colors text-center"
              >
                {t.contact}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
