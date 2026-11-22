"use client";

import { ArrowRight, Book, Layers, BarChart, FlaskConical } from "lucide-react";

const beforeItems = [
  "Estudos espalhados",
  "Sem direção clara",
  "Área confusa",
  "Dificuldade",
];

const afterItems = [
  "Tudo unificado",
  "Progresso claro",
  "Design limpo",
  "Facilidade",
];

function BeforeList() {
  return (
    <div className="space-y-3">
      {beforeItems.map((item, index) => (
        <div
          key={index}
          className={`flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50/50 p-4 text-base font-medium text-text-secondary transition-all ${
            index % 2 === 0 ? "sm:-translate-y-1" : "sm:translate-y-1"
          }`}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-200">
            <Book size={18} className="text-rose-600" strokeWidth={2} />
          </div>
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function AfterList() {
  return (
    <div className="space-y-3">
      {afterItems.map((item, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-base font-medium text-text-secondary transition-all"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-200">
            <Layers size={18} className="text-blue-600" strokeWidth={2} />
          </div>
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

export default function UnifiedStudyFlow() {
  return (
    <section
      id="comparativo"
      className="bg-surface py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="title-2 mb-4 font-bold text-text-primary">
            Antes vs Depois
          </h2>
          <p className="text-lg text-text-secondary">
            De um estudo confuso para um aprendizado com direção e clareza.
          </p>
        </div>

        <div className="grid gap-8 lg:gap-20 lg:grid-cols-[1fr_80px_1fr] items-center">
          <div className="rounded-3xl bg-gradient-to-br from-rose-50 to-white p-8 border border-rose-100">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-100 px-4 py-1.5 text-sm font-semibold text-rose-700">
                Antes
              </span>
              <h3 className="mt-3 text-2xl font-bold text-text-primary">
                Sem direção
              </h3>
            </div>
            <BeforeList />
          </div>

          <div className="flex items-center justify-center" aria-hidden="true">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface shadow-sm border border-grid-border">
              <ArrowRight
                size={32}
                className="text-text-secondary"
                strokeWidth={2}
              />
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50/80 p-8 border-2 border-blue-200">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
                Depois
              </span>
              <h3 className="mt-3 text-2xl font-bold text-text-primary">
                Com direção
              </h3>
            </div>
            <AfterList />
          </div>
        </div>
      </div>
    </section>
  );
}