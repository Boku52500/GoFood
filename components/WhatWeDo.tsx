import FadeIn from "./FadeIn";
import { Users, TrendingUp, ClipboardList } from "lucide-react";
import type { Translations } from "@/lib/translations";

type Props = { t: Translations["whatWeDo"] };

const icons = [Users, TrendingUp, ClipboardList];

export default function WhatWeDo({ t }: Props) {
  return (
    <section id="what-we-do" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="inline-block bg-white text-red-600 text-xs font-semibold px-3 py-1.5 rounded-full border border-red-100 mb-4">
            {t.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            {t.h2}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">{t.subtitle}</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.cards.map((card, i) => {
            const Icon = icons[i];
            return (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-5">
                    <Icon size={22} className="text-red-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed text-sm">
                    {card.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
