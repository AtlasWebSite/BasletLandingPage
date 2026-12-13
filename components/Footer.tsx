"use client";
import { trackEvent } from "@/lib/analytics";
import Link from "next/link";
import Image from "next/image";
import { Globe2 } from "lucide-react";
import { APP_URL } from "@/data/pricingData";

export default function Footer() {
  return (
    <footer className="bg-surface-light border-t border-grid-border py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <div className="absolute inset-0 bg-accent rounded-xl transform rotate-3" />
              <div className="relative h-full w-full flex items-center justify-center bg-surface rounded-xl shadow-sm">
                <span className="text-accent font-bold text-base">S</span>
              </div>
            </div>
            <span className="text-lg font-semibold text-text-primary">StudyFlow</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-text-secondary">
            <Link
              href="#recursos"
              className="inline-flex min-h-11 items-center transition-colors hover:text-accent"
              onClick={() => trackEvent("footer_nav_click", { section: "Recursos" })}
            >
              Recursos
            </Link>
            <Link
              href="#como-funciona"
              className="inline-flex min-h-11 items-center transition-colors hover:text-accent"
              onClick={() => trackEvent("footer_nav_click", { section: "Como funciona" })}
            >
              Como funciona
            </Link>
            <Link
              href="#planos"
              className="inline-flex min-h-11 items-center transition-colors hover:text-accent"
              onClick={() => trackEvent("footer_nav_click", { section: "Planos" })}
            >
              Planos
            </Link>
            <Link
              href="#faq"
              className="inline-flex min-h-11 items-center transition-colors hover:text-accent"
              onClick={() => trackEvent("footer_nav_click", { section: "FAQ" })}
            >
              FAQ
            </Link>
            <a
              href={APP_URL}
              className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-accent"
              onClick={() => trackEvent("footer_app_click")}
            >
              <Globe2 size={14} />
              Acessar App
            </a>
          </div>

          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <span>© {new Date().getFullYear()} StudyFlow</span>
            <span>•</span>
            <span className="text-xs">Todos os direitos reservados</span>
          </div>
        </div>
      </div>
    </footer>
  );
}