"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { DeckSlider } from "@/components/shared/DeckSlider";

const reviews = [
  {
    id: 1,
    name: "Jadoon",
    role: "Verified Customer",
    rating: 5,
    text: "I recently had a camera setup installed by UpEdge Technologies, and the service exceeded my expectations. The technicians were professional, arrived on time, and took the time to ensure everything was perfectly configured. The clarity of the camera feed is exceptional, and the entire process was smooth and hassle-free. Highly recommend!",
    offset: 0,
  },
  {
    id: 2,
    name: "Discovering Pakistan",
    role: "Business Owner",
    rating: 5,
    text: "Best in the town for CCTV installation and security solutions. Hired them for CCTV installation and was very satisfied with their work. Recommended if you are looking for security solutions.",
    offset: 20,
  },
  {
    id: 3,
    name: "Faizan Awan",
    role: "Corporate Client",
    rating: 5,
    text: "We will appreciate the team UpEdge Technology. His staff is very cooperative and professional in all types of advanced security system installation. I highly recommend UpEdge Technology staff for security purposes.",
    offset: 40,
  },
  {
    id: 4,
    name: "Obaidullah Munir",
    role: "Verified Customer",
    rating: 5,
    text: "Overall experience was good. The team was very cooperative and installed the equipment professionally.",
    offset: 20,
  },
  {
    id: 5,
    name: "Mohiz Shah",
    role: "Satisfied Client",
    rating: 5,
    text: "Too good experience and excellent customer service.",
    offset: 40,
  },
  {
    id: 6,
    name: "Saad Mustafa",
    role: "Business Owner",
    rating: 5,
    text: "Outstanding professionalism throughout the entire project. The team handled everything with expertise and attention to detail. Very satisfied with the security system installation.",
    offset: 60,
  },
  {
    id: 7,
    name: "Rashid Khan",
    role: "Warehouse Manager",
    rating: 5,
    text: "Excellent CCTV installation service. The team conducted a thorough site assessment and designed a setup that fit our warehouse monitoring needs perfectly. The installation was neat, professional, and completed on schedule.",
    offset: 20,
  },
  {
    id: 8,
    name: "Ayesha Ahmed",
    role: "Homeowner",
    rating: 5,
    text: "Very impressed with their CCTV installation. Our home now has complete coverage and clear remote viewing. The team was professional, explained everything clearly, and completed the work without any mess.",
    offset: 40,
  },
];

export function Testimonials() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-20 dark:bg-black"
    >
      <div className="relative container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span
            className="mb-3 inline-block text-[11px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "var(--luxe-gold)" }}
          >
            What Clients Say
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4 sm:mb-6">
            <span className="text-zinc-950 dark:text-white">Client Testimonials</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-700 dark:text-zinc-200 leading-relaxed">
            Clean installation, clear guidance, and support you can reach.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <DeckSlider
          slides={reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: review.offset }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: shouldReduceMotion ? 0.3 : 0.8,
                delay: shouldReduceMotion ? 0 : index * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="h-full"
            >
              <div className="group relative h-full overflow-hidden rounded-xl border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy)] p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8">
                <div
                  className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle at 85% 0%, var(--luxe-gold-soft), transparent 55%)" }}
                />

                <Quote
                  className="absolute right-6 top-6 h-10 w-10 opacity-[0.12]"
                  style={{ color: "var(--luxe-gold)" }}
                  fill="currentColor"
                />

                <div className="relative">
                  {/* Stars */}
                  <div className="mb-4 flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4"
                        style={{ color: "var(--luxe-gold)", fill: "var(--luxe-gold)" }}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="mb-6 min-h-[120px] text-sm leading-relaxed text-zinc-300 sm:text-base">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div
                    className="mt-auto pt-4"
                    style={{ borderTop: "1px solid var(--luxe-navy-border)" }}
                  >
                    <div className="font-semibold text-white">
                      {review.name}
                    </div>
                    <div className="text-sm" style={{ color: "var(--luxe-gold)" }}>
                      {review.role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          desktopGridClassName="grid lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto"
          className="mb-12 sm:mb-16"
        />
      </div>
    </section>
  );
}
