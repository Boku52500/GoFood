import FadeIn from "./FadeIn";
import type { Translations } from "@/lib/translations";

type Props = { t: Translations["howItWorks"] };

export default function HowItWorks({ t }: Props) {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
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

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-10 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-red-100 via-red-200 to-red-100" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="relative flex flex-col items-center text-center">
                  {/* Number circle */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-white border-2 border-red-100 shadow-sm flex items-center justify-center mb-6">
                    <span className="text-2xl font-extrabold text-red-600">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
