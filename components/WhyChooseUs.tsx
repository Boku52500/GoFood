import FadeIn from "./FadeIn";
import { Target, CheckCircle2, Zap, Layers } from "lucide-react";
import type { Translations } from "@/lib/translations";

type Props = { t: Translations["whyUs"] };

const icons = [Target, CheckCircle2, Zap, Layers];

export default function WhyChooseUs({ t }: Props) {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <FadeIn direction="left">
            <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold px-3 py-1.5 rounded-full border border-red-100 mb-4">
              {t.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              {t.h2}
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              {t.subtitle}
            </p>
            <a
              href="#cta"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              {t.cta}
            </a>
          </FadeIn>

          {/* Right: feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.items.map((item, i) => {
              const Icon = icons[i];
              return (
                <FadeIn key={i} delay={i * 0.08} direction="right">
                  <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 h-full">
                    <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={18} className="text-white" />
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
