import Link from "next/link";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import type { Lang, Translations } from "@/lib/translations";

type Props = {
  lang: Lang;
  t: Translations["footer"];
  nav: Translations["nav"];
  contact: Pick<Translations["cta"], "email" | "phone">;
};

const navAnchors = [
  { key: "whatWeDo" as const, href: "#what-we-do" },
  { key: "benefits" as const, href: "#benefits" },
  { key: "howItWorks" as const, href: "#how-it-works" },
  { key: "whyUs" as const, href: "#why-us" },
  { key: "faq" as const, href: "#faq" },
];

export default function Footer({ lang, t, nav, contact }: Props) {
  const otherLang: Lang = lang === "ka" ? "en" : "ka";

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link href={`/${lang}`} className="inline-block mb-4">
              <Image
                src="/footer.png"
                alt="GoFood"
                width={200}
                height={70}
                className="h-14 object-contain"
                style={{ width: "auto" }}
              />
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
              {t.description}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-sm font-semibold text-white mb-4">{t.navigation}</p>
            <ul className="flex flex-col gap-2.5">
              {navAnchors.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-semibold text-white mb-4">{t.contact}</p>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Mail size={14} />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Phone size={14} />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/gofoodge/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-gray-400 hover:text-white transition-colors"
                  aria-label="GoFood on Facebook"
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href={`/${otherLang}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-white border border-gray-700 hover:border-gray-500 rounded-full px-3 py-1 transition-colors"
                >
                  {otherLang === "en" ? "🇬🇧 English" : "🇬🇪 ქართული"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-xs text-gray-600 text-center">{t.rights}</p>
        </div>
      </div>
    </footer>
  );
}
