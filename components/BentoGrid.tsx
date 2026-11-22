"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers, GitMerge, CheckSquare, BarChart2, FolderKanban } from "lucide-react";
import { APP_URL } from "@/data/pricingData";
import { trackEvent } from "@/lib/analytics";

const bentoItems = [
  {
    title: "Flashcards",
    subtitle: "Revise ativamente",
    description: "Cartões interativos que facilitam a fixação com repetição espaçada.",
    icon: Layers,
    colSpan: "md:col-span-2",
    accentColor: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  {
    title: "Mapas Mentais",
    subtitle: "Conexões visuais",
    description: "Estruture temas complexos visualmente com nós e relacionamentos claros.",
    icon: GitMerge,
    colSpan: "md:col-span-1",
    accentColor: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  {
    title: "Testes e Quiz",
    subtitle: "Validação",
    description: "Simule situações reais de prova e valide seu conhecimento.",
    icon: CheckSquare,
    colSpan: "md:col-span-1",
    accentColor: "text-accent",
    bgColor: "bg-accent/5",
    borderColor: "border-accent/20",
  },
  {
    title: "Acompanhamento",
    subtitle: "Métricas",
    description: "Estatísticas diárias e gráficos animados para manter o ritmo.",
    icon: BarChart2,
    colSpan: "md:col-span-1",
    accentColor: "text-success",
    bgColor: "bg-success/5",
    borderColor: "border-success/20",
  },
];

export default function BentoGrid() {
  return (
    <section id="recursos" className="py-20 sm:py-28 bg-surface border-y border-grid-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="title-2 mb-4 font-bold text-text-primary">
            Tudo que você precisa para aprender
          </h2>
          <p className="text-lg text-text-secondary">
            Cada recurso conectado para criar uma rotina de estudo fluida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bentoItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className={`relative rounded-2xl border ${item.borderColor} ${item.bgColor} p-6 sm:p-8 transition-colors hover:border-text-secondary/30`}
              >
                <div className={`w-12 h-12 mb-6 rounded-xl bg-white border ${item.borderColor} flex items-center justify-center border-opacity-80`}>
                  <Icon size={24} className={item.accentColor} />
                </div>
                <span className="text-sm font-medium text-text-secondary block mb-2">
                  {item.subtitle}
                </span>
                <h3 className="text-2xl font-bold text-text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-base text-text-secondary leading-relaxed mb-6">
                  {item.description}
                </p>
                <a
                  href={APP_URL}
                  onClick={() => trackEvent("bento_resource_click", { resource: item.title })}
                  className="inline-flex items-center gap-2 text-accent font-medium text-sm transition-colors hover:text-accent-dark"
                >
                  Explorar no App
                  <ArrowRight
                    size={16}
                    strokeWidth={2}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}