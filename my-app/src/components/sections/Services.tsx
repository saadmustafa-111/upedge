"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Camera,
  Code,
  Fingerprint,
  Wrench,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ServiceCategory = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  tagline: string;
  icon: typeof Camera;
  image?: string;
  imageFit?: "cover" | "contain";
  services: string[];
};

const serviceCategories: ServiceCategory[] = [
  {
    id: "surveillance",
    number: "01",
    eyebrow: "Physical Security",
    title: "Surveillance & CCTV",
    tagline: "Round-the-clock visibility with professional-grade camera systems.",
    icon: Camera,
    image: "/camara2.png",
    imageFit: "contain",
    services: [
      "Security Cameras (Analog / IP / Wireless)",
      "System Design & Coverage Planning",
      "Remote Viewing Setup (Mobile & PC)",
    ],
  },
  {
    id: "software",
    number: "02",
    eyebrow: "Digital Systems",
    title: "Software & Digital Solutions",
    tagline: "Custom software that streamlines billing, stock, and operations.",
    icon: Code,
    image: "/POS/pexels-imin-technology-276315592-12935071.jpg",
    imageFit: "cover",
    services: [
      "POS, Inventory & Billing Systems",
      "Business Websites & eCommerce",
      "Admin Dashboards & Reporting",
    ],
  },
  {
    id: "access-control",
    number: "03",
    eyebrow: "Access Management",
    title: "Biometric & Access Control",
    tagline: "Secure entry and attendance with biometric precision.",
    icon: Fingerprint,
    image: "/camara1.png",
    imageFit: "contain",
    services: [
      "Biometric Attendance Machines",
      "Door Access Control Systems",
      "RFID / Card / Fingerprint Solutions",
    ],
  },
  {
    id: "maintenance",
    number: "04",
    eyebrow: "Ongoing Care",
    title: "Technical Support & Maintenance",
    tagline: "Dedicated support that keeps your systems running smoothly.",
    icon: Wrench,
    image: "/support/pexels-yankrukov-8867201.jpg",
    imageFit: "cover",
    services: [
      "Preventive & Corrective Maintenance",
      "On-site & Remote Support",
      "System Health Checks",
    ],
  },
  {
    id: "consultancy",
    number: "05",
    eyebrow: "Strategic Planning",
    title: "Consultancy",
    tagline: "Expert guidance to design the right system the first time.",
    icon: Lightbulb,
    image: "/support/altumcode-oZ61KFUQsus-unsplash.jpg",
    imageFit: "cover",
    services: [
      "Security Risk Assessment",
      "IT & Software Consultancy",
      "Cost-effective Solution Design",
    ],
  },
];

export function Services() {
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

  return (
    <section id="services" className="relative overflow-hidden bg-[#f6f3ec] py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-20 dark:bg-[var(--luxe-navy)]">
      <div className="relative container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight mb-4 sm:mb-6 text-zinc-950 dark:text-white">
            Our Services
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Comprehensive solutions from design to installation and ongoing support
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
          {serviceCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0.3 : 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="group relative aspect-[3/4] overflow-hidden rounded-lg border border-zinc-200 dark:border-[var(--luxe-navy-border)]"
              >
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={cn(
                      "transition-transform duration-500 group-hover:scale-105",
                      category.imageFit === "contain" ? "bg-[var(--luxe-navy-light)] object-contain p-10" : "object-cover"
                    )}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-[var(--luxe-navy)]">
                    <Icon className="h-20 w-20 opacity-50" style={{ color: "var(--luxe-gold)" }} />
                  </div>
                )}

                {/* Bottom gradient for legible overlay text */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 22%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0) 75%)",
                  }}
                />

                <span
                  className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] font-semibold tracking-[0.15em] backdrop-blur-sm"
                  style={{ color: "var(--luxe-gold)" }}
                >
                  {category.number}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span
                    className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.25em]"
                    style={{ color: "var(--luxe-gold)" }}
                  >
                    {category.eyebrow}
                  </span>

                  <h3 className="font-heading mb-1.5 text-xl text-white sm:text-2xl">
                    {category.title}
                  </h3>

                  <p className="mb-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {category.tagline}
                  </p>

                  <button
                    onClick={handleScrollToContact}
                    className="inline-flex items-center gap-1.5 border-b border-white/40 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 group-hover:border-white"
                  >
                    View Services
                    <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <Button
            onClick={handleScrollToContact}
            className={cn(
              "rounded-xl border border-[var(--luxe-navy)] bg-[var(--luxe-navy)] px-8 py-6 font-semibold text-white",
              "hover:bg-[var(--luxe-navy-border)]",
              "dark:border-white dark:bg-white dark:text-black dark:hover:bg-zinc-200",
              "transition-all duration-300"
            )}
            size="lg"
          >
            Request a Consultation
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
