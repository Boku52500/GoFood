"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, TrendingUp, Users, ShoppingBag, Star } from "lucide-react";
import type { Translations } from "@/lib/translations";

type Props = { t: Translations["hero"] };

const a = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.55 },
});

export default function Hero({ t }: Props) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Dot-grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #e5e7eb 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent" />
        <div className="absolute -top-20 right-0 w-[700px] h-[700px] rounded-full bg-red-50/70 blur-3xl" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* ── LEFT COLUMN ── */}
          <div className="flex flex-col">
            {/* H1 */}
            <motion.h1
              {...a(0.1)}
              className="text-[2.6rem] sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.1] tracking-tight text-gray-900 mb-6"
            >
              <span className="block">{t.h1Line1}</span>
              <span
                className="block"
                style={{
                  background: "linear-gradient(135deg, #dc2626 0%, #f97316 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t.h1Line2}
              </span>
              <span className="block">{t.h1Line3}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              {...a(0.2)}
              className="text-base sm:text-lg text-gray-500 leading-relaxed mb-8 max-w-lg"
            >
              {t.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div {...a(0.3)} className="flex flex-wrap gap-3 mb-10">
              <a
                href="#cta"
                className="group inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-3.5 rounded-2xl transition-all duration-200 shadow-lg shadow-red-200 hover:shadow-xl hover:shadow-red-300 hover:-translate-y-0.5"
              >
                {t.ctaPrimary}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#what-we-do"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold px-7 py-3.5 rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-sm"
              >
                {t.ctaSecondary}
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              {...a(0.4)}
              className="flex items-center gap-6 pt-6 border-t border-gray-100"
            >
              {[
                { value: t.stat1Value, label: t.stat1Label },
                { value: t.stat2Value, label: t.stat2Label },
                { value: t.stat3Value, label: t.stat3Label },
              ].map((stat, i) => (
                <div key={i} className={`flex flex-col ${i < 2 ? "pr-6 border-r border-gray-100" : ""}`}>
                  <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-none">
                    {stat.value}
                  </span>
                  <span className="text-xs text-gray-400 font-medium mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN — Abstract Visual ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative hidden lg:flex items-center justify-center min-h-[600px]"
          >
            {/* Floating card — top left */}
            <motion.div
              initial={{ opacity: 0, y: -16, x: -16 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="absolute top-16 left-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex items-center gap-3"
            >
              <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center">
                <TrendingUp size={20} className="text-red-600" />
              </div>
              <div>
                <p className="text-base font-extrabold text-gray-900">+200%</p>
                <p className="text-xs text-gray-400">{t.stat2Label}</p>
              </div>
            </motion.div>

            {/* Floating card — top right */}
            <motion.div
              initial={{ opacity: 0, y: -16, x: 16 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              className="absolute top-20 right-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex items-center gap-3"
            >
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                <Users size={20} className="text-blue-500" />
              </div>
              <div>
                <p className="text-base font-extrabold text-gray-900">30+</p>
                <p className="text-xs text-gray-400">{t.stat1Label}</p>
              </div>
            </motion.div>

            {/* Center logo — glow + hover */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.12, filter: "drop-shadow(0 0 48px rgba(220,38,38,0.6)) drop-shadow(0 0 20px rgba(220,38,38,0.4))", transition: { duration: 0.15 } }}
              whileTap={{ scale: 1 }}
              transition={{ delay: 0.5, duration: 0.15 }}
              className="relative z-10"
              style={{
                filter: "drop-shadow(0 0 28px rgba(220,38,38,0.3)) drop-shadow(0 0 10px rgba(220,38,38,0.15))",
              }}
            >
              {/* Animated glow pulse behind logo */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.1, 0.35] }}
                transition={{ repeat: Infinity, duration: 2.8 }}
                className="absolute inset-0 rounded-full bg-red-400 blur-2xl -z-10"
              />
              <Image
                src="/logo.png"
                alt="GoFood"
                width={180}
                height={180}
                className="object-contain relative z-10 select-none"
                draggable={false}
              />
            </motion.div>

            {/* Floating card — bottom left */}
            <motion.div
              initial={{ opacity: 0, y: 16, x: -16 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              className="absolute bottom-20 left-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex items-center gap-3"
            >
              <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center">
                <ShoppingBag size={20} className="text-green-500" />
              </div>
              <div>
                <p className="text-base font-extrabold text-gray-900">24/7</p>
                <p className="text-xs text-gray-400">{t.stat3Label}</p>
              </div>
            </motion.div>

            {/* Floating card — bottom right */}
            <motion.div
              initial={{ opacity: 0, y: 16, x: 16 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ delay: 1.15, duration: 0.5 }}
              className="absolute bottom-16 right-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex items-center gap-3"
            >
              <div className="w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center">
                <Star size={20} className="text-amber-500" />
              </div>
              <div>
                <p className="text-base font-extrabold text-gray-900">B2B</p>
                <p className="text-xs text-gray-400">Specialized</p>
              </div>
            </motion.div>

            {/* Decorative rings */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="absolute w-64 h-64 rounded-full border border-red-100 border-dashed"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.9 }}
              className="absolute w-[380px] h-[380px] rounded-full border border-gray-100"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
