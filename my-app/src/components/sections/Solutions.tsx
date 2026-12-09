"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Shield, Code, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { DeckSlider } from "@/components/shared/DeckSlider";

const solutions = [
  {
    id: "security",
    number: "01",
    eyebrow: "Physical Security",
    icon: Shield,
    title: "Security & Surveillance",
    outcome: "Complete visibility and incident tracking for your property",
    features: [
      "CCTV Cameras (Analog / IP / Wireless)",
      "System Design & Coverage Planning",
      "Installation & Remote Viewing Setup",
      "Biometric Attendance & Door Access Control (RFID)",
    ],
    image: "/dvr.png",
  },
  {
    id: "software",
    number: "02",
    eyebrow: "Digital Systems",
    icon: Code,
    title: "Software & Digital Solutions",
    outcome: "Custom software to run and grow your business",
    features: [
      "POS, Inventory & Billing Systems",
      "Business Websites & Online Ordering",
      "Admin Dashboards & Reporting",
    ],
    image: "/POS/pexels-imin-technology-276315592-12935051.jpg",
  },
];

export function Solutions() {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToBlueprint = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("blueprint");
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

  return (
    <section id="solutions" className="relative py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden scroll-mt-20">
      <div className="relative container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 sm:mb-6">
            <span className="text-zinc-950 dark:text-white">Complete Solutions</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Security, surveillance, and software tailored for homes, offices, retail, and industrial spaces
          </p>
        </motion.div>

        <DeckSlider
          slides={solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0.3 : 0.7,
                  delay: shouldReduceMotion ? 0 : index * 0.15,
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                className="h-full"
              >
                <div className="group relative h-full overflow-hidden rounded-xl border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy)] p-7 sm:p-10">
                  {/* Ambient gold glow */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle at 85% 0%, var(--luxe-gold-soft), transparent 55%)",
                    }}
                  />

                  <div className="relative flex h-full flex-col">
                    {/* Top row: number + icon badge, image */}
                    <div className="mb-8 flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 sm:h-16 sm:w-16"
                          style={{ borderColor: "var(--luxe-gold)" }}
                        >
                          <Icon className="h-6 w-6 sm:h-7 sm:w-7" style={{ color: "var(--luxe-gold)" }} />
                        </div>
                        <span
                          className="font-heading text-3xl sm:text-4xl"
                          style={{ color: "var(--luxe-gold)", opacity: 0.5 }}
                        >
                          {solution.number}
                        </span>
                      </div>

                      {solution.image && (
                        <div className="relative h-24 w-24 overflow-hidden rounded-lg border border-[var(--luxe-navy-border)] sm:h-28 sm:w-28">
                          <Image src={solution.image} alt={solution.title} fill className="object-cover" sizes="112px" />
                          <div
                            className="pointer-events-none absolute inset-0"
                            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0) 100%)" }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Eyebrow */}
                    <span
                      className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em]"
                      style={{ color: "var(--luxe-gold)" }}
                    >
                      {solution.eyebrow}
                    </span>

                    <h3 className="font-heading mb-3 text-2xl text-white sm:text-3xl">
                      {solution.title}
                    </h3>

                    {/* Ornamental divider */}
                    <div className="mb-4 flex items-center gap-3 sm:mb-5">
                      <span className="h-px w-8 bg-[var(--luxe-navy-border)]" />
                      <span className="text-xs" style={{ color: "var(--luxe-gold)" }}>✦</span>
                      <span className="h-px flex-1 bg-[var(--luxe-navy-border)]" />
                    </div>

                    <p className="mb-6 text-sm italic leading-relaxed text-zinc-400 sm:mb-8 sm:text-base">
                      {solution.outcome}
                    </p>

                    <div className="mb-8 flex-grow space-y-2 sm:mb-10 sm:space-y-2.5">
                      {solution.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 rounded-md border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy-light)]/60 px-4 py-2.5 transition-colors duration-300 group-hover:border-[var(--luxe-navy-lighter)]"
                        >
                          <span style={{ color: "var(--luxe-gold)" }}>—</span>
                          <span className="text-sm leading-relaxed text-zinc-200 sm:text-base">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Button
                      onClick={handleScrollToBlueprint}
                      className="w-full border bg-transparent py-5 text-xs font-semibold uppercase tracking-[0.2em] sm:py-6"
                      style={{
                        borderColor: "var(--luxe-gold)",
                        color: "var(--luxe-gold)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "var(--luxe-gold)";
                        e.currentTarget.style.color = "#09090b";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = "var(--luxe-gold)";
                      }}
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        Request Plan
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </span>
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
          desktopGridClassName="grid lg:grid-cols-2 gap-6 lg:gap-8"
        />
      </div>
    </section>
  );
}
