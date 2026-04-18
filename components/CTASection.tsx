import FadeIn from "./FadeIn";
import { MessageCircle, Mail, Phone } from "lucide-react";
import type { Translations } from "@/lib/translations";

type Props = { t: Translations["cta"] };

export default function CTASection({ t }: Props) {
  return (
    <section id="cta" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden bg-gradient-to-br from-red-600 to-red-700 rounded-3xl p-10 md:p-16 text-center shadow-xl">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white" />
            </div>

            <div className="relative">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                {t.h2}
              </h2>
              <p className="text-red-100 text-lg max-w-2xl mx-auto mb-10">
                {t.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
                <a
                  href={`https://wa.me/${t.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-red-600 hover:bg-red-50 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-sm"
                >
                  <MessageCircle size={16} />
                  {t.primary}
                </a>
                <a
                  href="#what-we-do"
                  className="inline-flex items-center justify-center gap-2 bg-red-500/40 hover:bg-red-500/60 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors border border-white/20"
                >
                  {t.secondary}
                </a>
              </div>

              {/* Contact info */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href={`mailto:${t.email}`}
                  className="inline-flex items-center gap-2 text-red-100 hover:text-white transition-colors text-sm font-medium"
                >
                  <Mail size={15} />
                  {t.email}
                </a>
                <span className="hidden sm:block w-px h-4 bg-red-400/50" />
                <a
                  href={`tel:${t.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 text-red-100 hover:text-white transition-colors text-sm font-medium"
                >
                  <Phone size={15} />
                  {t.phone}
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
