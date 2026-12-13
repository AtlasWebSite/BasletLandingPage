"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Globe2, LockKeyhole, RefreshCw, Menu, X } from "lucide-react";
import { useState } from "react";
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

  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-grid-border bg-surface/75 backdrop-blur-xl -webkit-backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          onClick={() => trackEvent("header_logo_click")}
        >
          <Image src="/favicon.ico" alt="" width={46} height={46} className="object-contain" />
          <span className="flex items-center gap-1 text-xl font-bold tracking-tight text-text-primary">
            StudyFlow
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
          </span>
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
          onClick={() => { setOpen(!open); trackEvent("header_mobile_menu_click"); }}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-2xl p-2.5 text-text-primary transition-colors hover:bg-grid-background md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && <motion.div onClick={() => setOpen(false)}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: "easeInOut" }}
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
        </motion.div>}
      </AnimatePresence>
    </header>
  );
}
