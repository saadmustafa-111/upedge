"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, Pill, Globe, Headphones, Monitor, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { DeckSlider } from "@/components/shared/DeckSlider";
import { WHATSAPP_URL } from "@/lib/constants";

const digitalServices = [
  {
    id: "pos",
    icon: ShoppingCart,
    title: "Smart POS & Billing System",
    oneLiner: "Transform your checkout with intelligent billing that tracks every sale, generates professional invoices, and provides real-time business insights.",
    tag: "Most Popular",
    images: ["/POS/pexels-imin-technology-276315592-12935051.jpg", "/POS/pexels-imin-technology-276315592-12935071.jpg", "/POS/pexels-karola-g-5239882.jpg"],
    features: [
      "Multi-user access with role-based permissions (cashier, manager, admin)",
      "Barcode scanning, thermal printing, and digital receipt via SMS/Email",
      "Daily/weekly/monthly sales reports with profit/loss analytics",
      "Customer purchase history and loyalty tracking",
    ],
  },
  {
    id: "inventory",
    icon: Package,
    title: "Inventory & Stock Control",
    oneLiner: "Never run out of stock or overstock again. Automated inventory tracking with intelligent alerts and supplier management.",
    tag: "Essential",
    images: ["/Inventory/pexels-kampus-7289723.jpg", "/Inventory/pexels-tiger-lily-4483942.jpg", "/Inventory/pexels-winson5293-2701434.jpg"],
    features: [
      "Real-time stock monitoring with low-stock and reorder alerts",
      "Purchase order management and supplier database",
      "Multi-location inventory support for chain stores",
      "Barcode-based stock in/out with complete audit trails",
    ],
  },
  {
    id: "pharmacy",
    icon: Pill,
    title: "Pharmacy Management Suite",
    oneLiner: "Complete pharmacy solution with batch tracking, expiry management, and regulatory compliance for medical stores.",
    tag: "Specialized",
    images: ["/pharmacy/pexels-pixabay-38568.jpg", "/pharmacy/Tax-bills.png", "/pharmacy/pharmacy-1024x505.gif"],
    features: [
      "Batch-wise tracking with expiry date alerts (15/30/60 days)",
      "Drug database with salt composition and alternatives",
      "Prescription management and patient records (HIPAA-ready)",
      "Supplier-wise purchase history and price comparison",
    ],
  },
  {
    id: "ecommerce",
    icon: Monitor,
    title: "eCommerce & Online Ordering",
    oneLiner: "Sell online through your own platform. Accept orders, manage deliveries, and grow your business beyond your physical store.",
    tag: "Growth Ready",
    images: ["/ecommerce/pexels-mikhail-nilov-6608888.jpg", "/ecommerce/pexels-n-voitkevich-6214386.jpg", "/ecommerce/pexels-shkrabaanthony-6207729.jpg"],
    features: [
      "Mobile-optimized catalog with product images and descriptions",
      "WhatsApp/SMS order notifications and customer communication",
      "COD, online payment, and delivery tracking integration",
      "Customer accounts, order history, and reviews management",
    ],
  },
  {
    id: "website",
    icon: Globe,
    title: "Business Website (SEO-Ready)",
    oneLiner: "Get found on Google by local customers. Professional website with local SEO optimization to drive foot traffic to your store.",
    tag: "Local Reach",
    images: ["/websites/rumman-amin-qXZ7mSns_LM-unsplash.jpg", "/websites/taan-huyn-Vf39GOek8CM-unsplash.jpg", "/websites/pexels-pramodtiwari-17330220.jpg"],
    features: [
      "Google Business Profile integration and local SEO optimization",
      "Mobile-first responsive design with fast loading",
      "Direct WhatsApp/call buttons, Google Maps integration",
      "Product/service showcase with gallery and testimonials",
    ],
  },
  {
    id: "support",
    icon: Headphones,
    title: "Ongoing Support & Training",
    oneLiner: "We don't just build and leave. Get continuous support, staff training, updates, and technical assistance whenever needed.",
    tag: "Peace of Mind",
    images: ["/support/altumcode-oZ61KFUQsus-unsplash.jpg", "/support/pexels-gustavo-fring-6720502.jpg", "/support/pexels-yankrukov-8867201.jpg"],
    features: [
      "Free staff training (on-site or remote) for smooth adoption",
      "Regular software updates and security patches",
      "Priority technical support via phone/WhatsApp/remote access",
      "Data backup, recovery assistance, and system health monitoring",
    ],
  },
];

const whatWeBuild = [
  "Point of Sale (POS)",
  "Inventory Systems",
  "Pharmacy Software",
  "Business Websites",
  "eCommerce Platforms",
  "Admin Dashboards",
  "Mobile Apps",
  "API Integrations",
];

export function DigitalSolutions() {
  const shouldReduceMotion = useReducedMotion();
  const [activeImageIndex, setActiveImageIndex] = useState<Record<string, number>>({});

  const nextImage = (serviceId: string, totalImages: number) => {
    setActiveImageIndex((prev) => ({
      ...prev,
      [serviceId]: ((prev[serviceId] || 0) + 1) % totalImages,
    }));
  };

  const prevImage = (serviceId: string, totalImages: number) => {
    setActiveImageIndex((prev) => ({
      ...prev,
      [serviceId]: ((prev[serviceId] || 0) - 1 + totalImages) % totalImages,
    }));
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Hi UpEdge Technologies,

I'm interested in your Digital Solutions for my retail business.

Business Details:
• Type: (Retail Shop / Medical Store / Grocery / Restaurant / Other)
• Current System: (Manual / Excel / Basic POS / None)
• Main Challenges: (Inventory tracking / Billing / Staff management / Online presence)

I need assistance with:
☐ Smart POS & Billing
☐ Inventory Management
☐ Pharmacy System
☐ eCommerce/Online Ordering
☐ Business Website
☐ Complete Package

Location: ___________
Best time to discuss: ___________

Please guide me with the best solution for my business.`
    );
    window.open(`${WHATSAPP_URL}?text=${message}`, "_blank");
  };

  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const headerOffset = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="digital"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-20 dark:bg-[var(--luxe-navy)]"
    >
      <div className="relative container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 md:mb-20"
        >
          <span
            className="mb-3 inline-block text-[11px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "var(--luxe-gold)" }}
          >
            For Retail & Business
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4 sm:mb-6">
            <span className="text-zinc-950 dark:text-white">Digital Solutions for Retail</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground dark:text-zinc-300 leading-relaxed">
            Custom software that streamlines billing, stock, and operations — built for your business.
          </p>
        </motion.div>

        {/* Digital Services Cards */}
        <DeckSlider
          slides={digitalServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0.3 : 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
                className="h-full"
              >
                <div
                  className={cn(
                    "group relative h-full overflow-hidden rounded-xl border border-zinc-200 bg-white p-6 dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)] sm:p-8",
                    "transition-all duration-300 hover:-translate-y-1"
                  )}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:opacity-60"
                    style={{ background: "radial-gradient(circle at 85% 0%, var(--luxe-gold-soft), transparent 55%)" }}
                  />

                  <div className="relative">
                  {/* Image Carousel */}
                  {service.images && service.images.length > 0 && (
                    <div className="relative w-full h-40 sm:h-48 rounded-2xl overflow-hidden mb-4 group/carousel">
                      <Image
                        src={service.images[activeImageIndex[service.id] || 0]}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />

                      {/* Tag Badge */}
                      {service.tag && (
                        <div className="absolute top-3 right-3 z-10">
                          <span
                            className="whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] backdrop-blur-sm sm:text-xs"
                            style={{ borderColor: "var(--luxe-gold)", color: "var(--luxe-gold)", backgroundColor: "rgba(9,9,11,0.7)" }}
                          >
                            {service.tag}
                          </span>
                        </div>
                      )}

                      {/* Carousel Controls */}
                      {service.images.length > 1 && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              prevImage(service.id, service.images.length);
                            }}
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 z-10"
                            aria-label="Previous image"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              nextImage(service.id, service.images.length);
                            }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 z-10"
                            aria-label="Next image"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                          
                          {/* Dots Indicator */}
                          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                            {service.images.map((_, idx) => (
                              <button
                                key={idx}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveImageIndex((prev) => ({
                                    ...prev,
                                    [service.id]: idx,
                                  }));
                                }}
                                className={cn(
                                  "w-1.5 h-1.5 rounded-full transition-all duration-300",
                                  (activeImageIndex[service.id] || 0) === idx
                                    ? "bg-white w-4"
                                    : "bg-white/50 hover:bg-white/80"
                                )}
                                aria-label={`Go to image ${idx + 1}`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-110 dark:bg-transparent sm:mb-6 sm:h-16 sm:w-16"
                    style={{ borderColor: "var(--luxe-gold)", backgroundColor: "var(--luxe-gold-soft)" }}
                  >
                    <Icon className="h-7 w-7 sm:h-8 sm:w-8" style={{ color: "var(--luxe-gold)" }} />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading mb-3 text-xl text-foreground dark:text-white sm:mb-4 sm:text-2xl">
                    {service.title}
                  </h3>

                  {/* One-liner */}
                  <p className="text-sm sm:text-base text-muted-foreground dark:text-zinc-400 leading-relaxed">
                    {service.oneLiner}
                  </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
          desktopGridClassName="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16"
        />

        {/* What We Build Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, delay: shouldReduceMotion ? 0 : 0.3 }}
          className="text-center mb-8 sm:mb-12"
        >
          <p className="text-sm sm:text-base text-muted-foreground dark:text-zinc-400 mb-4 sm:mb-6 font-medium">Our Technology Stack</p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {whatWeBuild.map((item) => (
              <span
                key={item}
                className="rounded-full border px-3 py-1.5 text-xs font-medium text-zinc-900 dark:text-white sm:text-sm"
                style={{ borderColor: "rgba(201,162,74,0.3)", backgroundColor: "var(--luxe-gold-soft)" }}
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, delay: shouldReduceMotion ? 0 : 0.35 }}
          className="max-w-4xl mx-auto mb-10 sm:mb-14"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
            <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)]">
              <div className="mb-1 text-2xl sm:text-3xl font-bold" style={{ color: "var(--luxe-gold)" }}>100%</div>
              <div className="text-xs sm:text-sm text-muted-foreground dark:text-zinc-400">Custom Built</div>
              <div className="text-[10px] sm:text-xs text-muted-foreground/80 dark:text-zinc-500 mt-1">Tailored to your business</div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)]">
              <div className="mb-1 text-2xl font-bold text-zinc-950 dark:text-white sm:text-3xl">24/7</div>
              <div className="text-xs sm:text-sm text-muted-foreground dark:text-zinc-400">Support Available</div>
              <div className="text-[10px] sm:text-xs text-muted-foreground/80 dark:text-zinc-500 mt-1">We're here when you need us</div>
            </div>
          </div>
        </motion.div>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, delay: shouldReduceMotion ? 0 : 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-6 sm:mb-8"
        >
          <Button
            onClick={handleWhatsAppClick}
            className="w-full rounded-lg border-0 px-6 text-base font-semibold transition-all duration-300 sm:w-auto sm:px-8 sm:text-lg"
            style={{ backgroundColor: "var(--luxe-gold)", color: "#09090b" }}
            size="lg"
          >
            Discuss Your Requirement
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            onClick={handleScrollToContact}
            variant="outline"
            className="w-full rounded-lg border-2 bg-transparent px-6 text-base font-semibold transition-all duration-300 hover:bg-transparent sm:w-auto sm:px-8 sm:text-lg"
            style={{ borderColor: "var(--luxe-gold)", color: "var(--luxe-gold)" }}
            size="lg"
          >
            Request Site Survey
          </Button>
        </motion.div>

        {/* Small Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, delay: shouldReduceMotion ? 0 : 0.5 }}
          className="text-center text-sm sm:text-base text-muted-foreground dark:text-zinc-400"
        >
          <span className="font-semibold" style={{ color: "var(--luxe-gold)" }}>Security & Surveillance</span> is our primary expertise. Digital solutions are offered as complementary services for our business clients seeking comprehensive technology integration.
        </motion.p>
      </div>
    </section>
  );
}
