"use client";

import { motion } from "framer-motion";
import { Layers, Sparkles, Clock, BarChart } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Crie ou escolha",
    description: "Insira suas anotações diretamente na plataforma.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Organize",
    description: "Cadernos, mapas mentais e disciplinas.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Reforce",
    description: "Flashcards e testes para praticar.",
    icon: Clock,
  },
  {
    number: "04",
    title: "Acompanhe",
    description: "Métricas e progresso visual.",
    icon: BarChart,
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-surface-light py-20 sm:py-28 border-y border-grid-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="title-2 mb-4 font-bold text-text-primary">
            Como funciona
          </h2>
          <p className="text-lg text-text-secondary">
            Quatro passos simples para transformar qualquer assunto em domínio.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="relative rounded-2xl bg-surface border border-grid-border p-8 transition-shadow hover:shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-bold text-text-secondary opacity-50">
                  {step.number}
                </span>
                <div className="w-12 h-12 rounded-xl bg-surface-light flex items-center justify-center border border-grid-border">
                  <step.icon size={24} className="text-text-primary" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">
                {step.title}
              </h3>
              <p className="text-base text-text-secondary">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}