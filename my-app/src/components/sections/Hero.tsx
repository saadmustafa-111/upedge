"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, ShieldCheck, Clock, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { HeroBackground } from "@/components/visuals/HeroBackground";
import { WHATSAPP_URL } from "@/lib/constants";

const stats = [
  { icon: Award, label: "10+ Years Experience" },
  { icon: ShieldCheck, label: "500+ Projects Delivered" },
  { icon: Clock, label: "24/7 Support" },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("contact");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : fadeUp;

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-5rem)] overflow-hidden scroll-mt-20"
    >
      <HeroBackground />
      <div className="scanline" />
      <Header />

      <div className="relative z-10 container mx-auto flex min-h-[calc(100svh-5rem)] px-4 pb-10 pt-28 sm:px-6 sm:pb-16 sm:pt-32 md:pt-36 lg:items-center lg:py-28">
        <motion.div
          variants={shouldReduceMotion ? undefined : container}
          initial="hidden"
          animate="show"
          className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-2 text-center sm:px-4 md:px-6 lg:px-8"
        >
          {/* Eyebrow */}
          <motion.span
            variants={variants}
            className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] sm:mb-6 sm:text-xs"
            style={{ color: "var(--luxe-gold)" }}
          >
            <span className="h-px w-6" style={{ backgroundColor: "var(--luxe-gold)" }} />
            Security · Software · Access Control
            <span className="h-px w-6" style={{ backgroundColor: "var(--luxe-gold)" }} />
          </motion.span>

          {/* Headline */}
          <motion.h1
            variants={variants}
            className="font-heading text-[2.75rem] leading-[1.02] tracking-tight text-zinc-950 sm:text-6xl md:text-7xl lg:text-[5.5rem] dark:text-white"
          >
            Complete Solutions
            <br />
            for{" "}
            <span className="relative inline-block" style={{ color: "var(--luxe-gold)" }}>
              Security &amp; Software
            </span>
          </motion.h1>

          {/* Subtitle — trimmed to one line */}
          <motion.p
            variants={variants}
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-700 sm:mt-6 sm:text-lg dark:text-zinc-300"
          >
            One team for CCTV, access control, and business software — installed right, backed for life.
          </motion.p>

          {/* Stats strip */}
          <motion.div
            variants={variants}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:mt-9 sm:gap-x-10"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-center gap-2">
                  {i > 0 && (
                    <span className="hidden h-4 w-px bg-zinc-300 dark:bg-zinc-700 sm:-ml-6 sm:mr-6 sm:block" />
                  )}
                  <Icon className="h-4 w-4 shrink-0" style={{ color: "var(--luxe-gold)" }} />
                  <span className="text-xs font-medium text-zinc-700 sm:text-sm dark:text-zinc-300">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={variants}
            className="mt-9 flex w-full flex-col gap-3 sm:mt-11 sm:w-auto sm:flex-row sm:justify-center"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Button
                onClick={handleScrollToContact}
                size="lg"
                className={cn(
                  "group h-12 w-full rounded-lg border-0 px-6 text-sm font-semibold transition-all duration-300 sm:w-auto sm:px-8 sm:text-base"
                )}
                style={{ backgroundColor: "var(--luxe-gold)", color: "#09090b" }}
              >
                Request Site Survey
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                size="lg"
                className="h-12 w-full rounded-lg border-2 bg-transparent px-6 text-sm font-semibold transition-all duration-300 hover:bg-transparent sm:w-auto sm:px-8 sm:text-base"
                style={{ borderColor: "var(--luxe-gold)", color: "var(--luxe-gold)" }}
                asChild
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  WhatsApp Quick Quote
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      {!shouldReduceMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-9 w-5 items-start justify-center rounded-full border-2 pt-1.5"
            style={{ borderColor: "var(--luxe-gold)" }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--luxe-gold)" }} />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
