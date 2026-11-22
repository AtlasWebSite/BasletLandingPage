"use client";

import { AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Globe2, LockKeyhole, RefreshCw, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { APP_URL } from "@/data/pricingData";
import { trackEvent } from "@/lib/analytics";

const navLinks = [
  { name: "Recursos", href: "#recursos" },
  { name: "Como funciona", href: "#como-funciona" },
  { name: "Comparativo", href: "#comparativo" },
  { name: "Planos", href: "#planos" },
  { name: "FAQ", href: "#faq" },
];

export default function Header() {
  const shouldReduceMotion = useReducedMotion();

  const headerBlur = 15;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-grid-border bg-surface/75 backdrop-blur-xl -webkit-backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-h-[32px] items-center gap-3"
          onClick={() => trackEvent("header_logo_click")}
        >
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 bg-accent rounded-xl transform rotate-3" />
            <div className="relative h-full w-full flex items-center justify-center bg-surface rounded-xl shadow-sm">
              <span className="text-accent font-bold text-sm">S</span>
            </div>
          </div>
          <span className="text-lg font-semibold text-text-primary">StudyFlow</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => trackEvent("header_nav_click", { section: link.name })}
              className="text-base font-medium text-text-secondary transition-colors hover:text-accent"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`${APP_URL}login`}
            onClick={() => trackEvent("header_login_click")}
            className="text-base font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Entrar
          </a>
          <a
            href={APP_URL}
            onClick={() => trackEvent("header_cta_click")}
            className="btn-primary"
          >
            Começar
            <ArrowRight size={16} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => trackEvent("header_mobile_menu_click")}
          aria-label="Abrir menu"
          aria-expanded={false}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-2xl p-2.5 text-text-primary transition-colors hover:bg-grid-background md:hidden"
        >
          <Menu size={22} strokeWidth={2} />
        </button>
      </div>

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="border-t border-grid-border bg-surface md:hidden"
        >
          <div className="flex flex-col gap-2 p-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => trackEvent("header_mobile_nav_click", { section: link.name })}
                className="py-3 text-base font-medium text-text-primary transition-colors hover:text-accent"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-3 border-t border-grid-border">
              <a
                href={`${APP_URL}login`}
                onClick={() => trackEvent("header_mobile_login_click")}
                className="flex-1 rounded-xl border border-grid-border py-3 text-center text-base font-medium text-text-primary transition-colors hover:bg-grid-background"
              >
                Entrar
              </a>
              <a
                href={APP_URL}
                onClick={() => trackEvent("header_mobile_cta_click")}
                className="flex-1 btn-primary"
              >
                Começar
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.header>
  );
}