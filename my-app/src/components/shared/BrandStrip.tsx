"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MobileSlider } from "./MobileSlider";

const brands = [
  { name: "Hikvision", logo: "/brands/hikvision.png" },
  { name: "Dahua", logo: "/brands/dhuva.png" },
  { name: "UNV", logo: "/brands/UNV.png" },
  { name: "IMOU", logo: "/brands/IMOU.png" },
  { name: "EZVIZ", logo: "/brands/ezviz.jpg" },
  { name: "Tenda", logo: "/brands/tenda.png" },
  { name: "TP-Link", logo: "/brands/tplink.jpg" },
];

interface BrandStripProps {
  variant?: "default" | "compact";
  showTitle?: boolean;
}

function BrandTile({
  brand,
  isCompact,
  delay,
  shouldReduceMotion,
}: {
  brand: { name: string; logo: string };
  isCompact: boolean;
  delay: number;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: shouldReduceMotion ? 0.3 : 0.5, delay: shouldReduceMotion ? 0 : delay }}
      className="group relative flex w-full flex-col items-center gap-3 overflow-hidden rounded-xl border border-zinc-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy)] sm:p-5"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle at 50% 0%, var(--luxe-gold-soft), transparent 70%)" }}
      />
      <div
        className={cn(
          "relative transition-transform duration-300 group-hover:scale-105",
          isCompact ? "h-10 w-24 sm:h-12 sm:w-28" : "h-12 w-28 sm:h-14 sm:w-32"
        )}
      >
        <Image
          src={brand.logo}
          alt={`${brand.name} logo`}
          fill
          className="object-contain"
          sizes={isCompact ? "112px" : "128px"}
        />
      </div>
      <span
        className={cn(
          "relative text-center font-medium text-zinc-500 transition-colors duration-300 group-hover:text-zinc-950 dark:text-zinc-400 dark:group-hover:text-white",
          isCompact ? "text-xs" : "text-sm"
        )}
      >
        {brand.name}
      </span>
    </motion.div>
  );
}

export function BrandStrip({ variant = "default", showTitle = true }: BrandStripProps) {
  const shouldReduceMotion = useReducedMotion();
  const isCompact = variant === "compact";

  return (
    <div className={cn("w-full min-w-0 overflow-hidden", isCompact ? "py-6 sm:py-8" : "")}>
      {showTitle && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          className={cn(
            "text-center mb-6 sm:mb-8",
            isCompact ? "max-w-2xl mx-auto" : "max-w-4xl mx-auto"
          )}
        >
          <span
            className="mb-2 inline-block text-[11px] font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--luxe-gold)" }}
          >
            Our Partners
          </span>
          <h3
            className={cn(
              "font-heading text-zinc-950 dark:text-white mb-2",
              isCompact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
            )}
          >
            Trusted Brands We Use
          </h3>
          <p
            className={cn(
              "text-zinc-600 dark:text-zinc-300 leading-relaxed",
              isCompact ? "text-sm" : "text-sm sm:text-base"
            )}
          >
            We work with industry-leading brands for performance and long-term reliability.
          </p>
        </motion.div>
      )}

      {/* Desktop Grid */}
      <div className="hidden md:block">
        <div className="grid grid-cols-4 lg:grid-cols-7 gap-4 lg:gap-5 items-start justify-items-stretch max-w-6xl mx-auto">
          {brands.map((brand, idx) => (
            <BrandTile
              key={brand.name}
              brand={brand}
              isCompact={isCompact}
              delay={idx * 0.05}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>

      {/* Mobile Slider */}
      <div className="min-w-0 md:hidden">
        <MobileSlider
          items={brands.map((brand, idx) => (
            <div key={brand.name} className="min-w-0 px-1.5">
              <BrandTile
                brand={brand}
                isCompact={isCompact}
                delay={idx * 0.05}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>
          ))}
          showDots={false}
          align="center"
          desktopGridClassName="grid grid-cols-3 gap-4"
        />
      </div>
    </div>
  );
}
