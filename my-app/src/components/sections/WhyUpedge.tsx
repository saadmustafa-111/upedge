"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Target, Award, Users, HeadphonesIcon, Building2, ShoppingBag, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { DeckSlider } from "@/components/shared/DeckSlider";
import { BrandStrip } from "@/components/shared/BrandStrip";
import { YEARS_EXPERIENCE, PROJECTS_COMPLETED } from "@/lib/constants";

const achievements = [
  {
    number: "01",
    icon: Award,
    value: `${YEARS_EXPERIENCE}+`,
    label: "Years Experience",
    description: "Over 10 years of hands-on expertise",
  },
  {
    number: "02",
    icon: Target,
    value: `${PROJECTS_COMPLETED}+`,
    label: "Projects Completed",
    description: "Successfully delivered installations",
  },
  {
    number: "03",
    icon: Users,
    value: "Trained",
    label: "Professional Team",
    description: "Certified and experienced technicians",
  },
  {
    number: "04",
    icon: HeadphonesIcon,
    value: "24/7",
    label: "Support Available",
    description: "Reliable after-sales support",
  },
];

const industries = [
  { icon: Building2, name: "Residential" },
  { icon: ShoppingBag, name: "Commercial & Retail" },
  { icon: Building2, name: "Offices & Institutions" },
  { icon: GraduationCap, name: "Educational" },
];

export function WhyUpedge() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why"
      className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-20 dark:bg-black"
    >
      <div className="relative container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 md:mb-20"
        >
          <span
            className="mb-3 inline-block text-[11px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "var(--luxe-gold)" }}
          >
            The UpEdge Standard
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4 sm:mb-6">
            <span className="text-zinc-950 dark:text-white">Why UpEdge</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-700 dark:text-zinc-200 leading-relaxed">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">Security, Surveillance, Software & Access Control</span> — backed by over 10 years of experience and 500+ successful projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          className="max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="relative overflow-hidden rounded-xl border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy)] p-6 sm:p-8 lg:p-10">
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(circle at 85% 0%, var(--luxe-gold-soft), transparent 55%)" }}
            />
            <div className="relative">
              <span
                className="mb-2 inline-block text-[11px] font-semibold uppercase tracking-[0.25em]"
                style={{ color: "var(--luxe-gold)" }}
              >
                About Us
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl text-white mb-5">
                Company Profile
              </h3>
              <div className="space-y-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
                <p>
                  <span className="font-semibold text-white">UpEdge Technologies</span> specializes in comprehensive security, surveillance, software, and access control solutions. With over 10 years of hands-on experience and over 500 completed projects, we deliver reliable installations and scalable solutions tailored to your specific needs.
                </p>
                <p>
                  Our focus extends beyond installation — we ensure{" "}
                  <span className="font-semibold text-white">cost-effective planning</span>,{" "}
                  <span className="font-semibold text-white">manufacturer-standard installations</span>, and{" "}
                  <span className="font-semibold text-white">dependable after-sales support</span> to keep your systems running smoothly.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <DeckSlider
          slides={achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.label}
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
                <div className="group relative h-full overflow-hidden rounded-xl border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy)] p-6 text-center transition-all duration-300 hover:-translate-y-1 sm:p-8">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(circle at 50% 0%, var(--luxe-gold-soft), transparent 60%)" }}
                  />

                  <span
                    className="relative mb-4 inline-block text-xs font-semibold tracking-[0.2em]"
                    style={{ color: "var(--luxe-gold)" }}
                  >
                    {achievement.number}
                  </span>

                  <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-105 sm:mb-6 sm:h-16 sm:w-16" style={{ borderColor: "var(--luxe-gold)" }}>
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" style={{ color: "var(--luxe-gold)" }} />
                  </div>

                  <div className="relative mb-2 font-heading text-3xl text-white sm:text-4xl lg:text-5xl">
                    {achievement.value}
                  </div>

                  <div className="relative mb-2 text-lg font-bold text-white sm:text-xl">
                    {achievement.label}
                  </div>

                  <p className="relative text-sm text-zinc-400 leading-relaxed sm:text-base">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
          desktopGridClassName="grid lg:grid-cols-4 gap-6 lg:gap-8 mb-12 sm:mb-16 lg:mb-20"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
          className="max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-20"
        >
          <h3 className="font-heading text-2xl sm:text-3xl text-center text-zinc-950 dark:text-white mb-6 sm:mb-8">
            Industries We Serve
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {industries.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: shouldReduceMotion ? 0.3 : 0.5,
                    delay: shouldReduceMotion ? 0 : idx * 0.1,
                  }}
                  className="group relative overflow-hidden rounded-xl border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy)] p-4 text-center transition-all duration-300 hover:-translate-y-1 sm:p-6"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(circle at 85% 0%, var(--luxe-gold-soft), transparent 55%)" }}
                  />
                  <Icon className="relative mx-auto mb-3 h-8 w-8" style={{ color: "var(--luxe-gold)" }} />
                  <p className="relative text-sm sm:text-base font-semibold text-white">
                    {industry.name}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, delay: shouldReduceMotion ? 0 : 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <BrandStrip variant="default" showTitle={true} />
        </motion.div>
      </div>
    </section>
  );
}
