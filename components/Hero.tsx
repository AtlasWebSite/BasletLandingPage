"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check2 } from "lucide-react";
import { APP_URL } from "@/data/pricingData";
import { trackEvent } from "@/lib/analytics";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full bg-surface-light pt-24 pb-20 sm:pt-32 sm:pb-32 lg:pt-40 lg:pb-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: shouldReduceMotion ? 1 : 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: "easeOut" }}
            className="flex-1 max-w-2xl lg:max-w-3xl"
          >
            <h1 className="title-1 mb-6 font-bold text-text-primary">
              Dobre seu desempenho
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
                em 14 dias
              </span>
            </h1>

            <p className="body text-text-secondary mb-10 max-w-xl">
              Flashcards, mapas mentais e testes reunidos em uma experiência simples e visual
              para organizar seus estudos e acompanhar sua evolução.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-10">
              <a
                href={APP_URL}
                onClick={() => trackEvent("hero_primary_cta_click")}
                className="btn-primary w-full sm:w-auto justify-center"
              >
                Criar minha conta
                <ArrowRight size={16} />
              </a>
              <a
                href="#como-funciona"
                onClick={(event) => {
                  const target = document.querySelector<HTMLElement>("#como-funciona");
                  if (target) {
                    event.preventDefault();
                    target.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="btn-secondary w-full sm:w-auto justify-center"
              >
                Ver como funciona
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <Check2 size={16} className="text-success flex-shrink-0" />
                <span>Acesso pelo navegador</span>
              </div>
              <div className="flex items-center gap-2">
                <Check2 size={16} className="text-success flex-shrink-0" />
                <span>Multi-dispositivo</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16, scale: 0.96 }}
            animate={{ opacity: shouldReduceMotion ? 1 : 1, x: 0, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: 0.1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="relative w-full max-w-[420px] lg:ml-auto"
          >
            <div className="relative rounded-3xl overflow-hidden bg-neutral-950 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="text-xs font-medium text-white/60">StudyFlow</span>
              </div>
              <div className="aspect-video bg-gradient-to-br from-blue-50 to-indigo-50">
                <img
                  src="/hero-studyflow-dashboard-real.jpg"
                  alt="Dashboard do StudyFlow mostrando aproveitamento e cards pendentes"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 flex -space-x-2 rounded-2xl p-2 bg-surface shadow-lg ring-1 ring-white/20">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-surface bg-gradient-to-br from-emerald-200 to-emerald-300"
                >
                  <span className="text-xs font-semibold text-emerald-700 absolute inset-0 flex items-center justify-center">
                    {["M", "J", "R", "L"][i - 1]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}