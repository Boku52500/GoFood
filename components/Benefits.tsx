import FadeIn from "./FadeIn";
import { DollarSign, Shield, ArrowUpRight, BarChart3 } from "lucide-react";
import type { Translations } from "@/lib/translations";

type Props = { t: Translations["benefits"] };

const icons = [DollarSign, Shield, ArrowUpRight, BarChart3];

export default function Benefits({ t }: Props) {
  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold px-3 py-1.5 rounded-full border border-red-100 mb-4">
            {t.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            {t.h2}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">{t.subtitle}</p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {t.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="flex gap-5 p-6 rounded-2xl border border-gray-100 hover:border-red-100 hover:bg-red-50/30 transition-all duration-300 group">
                  <div className="flex-shrink-0 w-11 h-11 bg-red-50 group-hover:bg-red-100 rounded-xl flex items-center justify-center transition-colors">
                    <Icon size={20} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
