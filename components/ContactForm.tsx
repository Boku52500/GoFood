"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import FadeIn from "./FadeIn";
import type { Translations } from "@/lib/translations";

type Props = { t: Translations["contactForm"] };

type FormData = { name: string; phone: string; business: string };

export default function ContactForm({ t }: Props) {
  const [submitted, setSubmitted] = useState(false);

  const schema = z.object({
    name: z.string().min(1, t.nameRequired),
    phone: z.string().min(1, t.phoneRequired),
    business: z.string().min(1, t.businessRequired),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            {t.h2}
          </h2>
          <p className="text-lg text-gray-500">{t.subtitle}</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10">
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-green-500" />
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  {t.success}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-700">
                    {t.name}
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    placeholder={t.namePlaceholder}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/30 transition-all ${
                      errors.name
                        ? "border-red-300 focus:ring-red-400/30"
                        : "border-gray-200 focus:border-red-300"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500">{errors.name.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-700">
                    {t.phone}
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder={t.phonePlaceholder}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/30 transition-all ${
                      errors.phone
                        ? "border-red-300 focus:ring-red-400/30"
                        : "border-gray-200 focus:border-red-300"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500">{errors.phone.message}</p>
                  )}
                </div>

                {/* Business */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-700">
                    {t.business}
                  </label>
                  <input
                    {...register("business")}
                    type="text"
                    placeholder={t.businessPlaceholder}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/30 transition-all ${
                      errors.business
                        ? "border-red-300 focus:ring-red-400/30"
                        : "border-gray-200 focus:border-red-300"
                    }`}
                  />
                  {errors.business && (
                    <p className="text-xs text-red-500">
                      {errors.business.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-70 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      {t.submitting}
                    </>
                  ) : (
                    t.submit
                  )}
                </button>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
