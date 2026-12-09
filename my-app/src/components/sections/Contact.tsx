"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Mail,
  Phone as PhoneIcon,
  MapPin,
  Send,
  Facebook,
  MapPinned,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DeckSlider } from "@/components/shared/DeckSlider";
import {
  EMAIL,
  PHONE_DISPLAY_PRIMARY,
  PHONE_DISPLAY_SECONDARY,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
  ADDRESS,
  FACEBOOK_PAGE,
  GOOGLE_BUSINESS_NAME,
  WHATSAPP_URL,
} from "@/lib/constants";

const contactCards = [
  {
    id: "email",
    label: "Email",
    value: EMAIL,
    icon: Mail,
    href: `mailto:${EMAIL}`,
  },
  {
    id: "phone1",
    label: "Phone (Primary)",
    value: PHONE_DISPLAY_PRIMARY,
    icon: PhoneIcon,
    href: `tel:${PHONE_PRIMARY}`,
  },
  {
    id: "phone2",
    label: "Phone (Secondary)",
    value: PHONE_DISPLAY_SECONDARY,
    icon: PhoneIcon,
    href: `tel:${PHONE_SECONDARY}`,
  },
  {
    id: "address",
    label: "Address",
    value: ADDRESS,
    icon: MapPin,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
  },
  {
    id: "facebook",
    label: "Facebook",
    value: `@${FACEBOOK_PAGE}`,
    icon: Facebook,
    href: `https://facebook.com/${FACEBOOK_PAGE}`,
  },
  {
    id: "google",
    label: "Google Business",
    value: GOOGLE_BUSINESS_NAME,
    icon: MapPinned,
    href: `https://www.google.com/search?q=${encodeURIComponent(GOOGLE_BUSINESS_NAME)}`,
  },
];

const solutionTypes = ["Security", "Software", "Access Control"];
const spaceTypes = ["Home", "Retail", "Office", "Warehouse", "Educational"];

export function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedSolution, setSelectedSolution] = useState<string | null>(null);
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [location, setLocation] = useState("");
  const [note, setNote] = useState("");

  const generateMessage = () => {
    const parts = ["Hi! I'd like to discuss a project with UpEdge Technologies."];
    
    if (selectedSolution) parts.push(`\n📍 Solution Type: ${selectedSolution}`);
    if (selectedSpace) parts.push(`🏢 Space Type: ${selectedSpace}`);
    if (location) parts.push(`📌 Location: ${location}`);
    if (note) parts.push(`📝 Details: ${note}`);
    
    parts.push("\nPlease contact me to discuss further.");
    
    return parts.join("\n");
  };

  const handleWhatsApp = () => {
    const message = generateMessage();
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleEmail = () => {
    const message = generateMessage();
    const subject = "Project Inquiry - UpEdge Technologies";
    window.open(
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-20 dark:bg-black"
    >
      <div className="relative container mx-auto px-4 sm:px-6">
        {/* Section Header */}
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
            We&apos;d Love to Hear From You
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4 sm:mb-6">
            <span className="text-zinc-950 dark:text-white">Get in Touch</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground dark:text-slate-300 leading-relaxed">
            Reach out for consultations, site surveys, or any questions about our solutions
          </p>
        </motion.div>

        {/* Contact Cards */}
        <DeckSlider
          slides={contactCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0.3 : 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
                className="h-full"
              >
                <a
                  href={card.href}
                  target={card.id === "facebook" || card.id === "google" || card.id === "address" ? "_blank" : undefined}
                  rel={card.id === "facebook" || card.id === "google" || card.id === "address" ? "noopener noreferrer" : undefined}
                  className="group relative block h-full cursor-pointer overflow-hidden rounded-lg border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy)] p-6 transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(circle at 85% 0%, var(--luxe-gold-soft), transparent 55%)" }}
                  />

                  <div className="relative">
                    {/* Icon */}
                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-105"
                      style={{ borderColor: "var(--luxe-gold)" }}
                    >
                      <Icon className="h-5 w-5" style={{ color: "var(--luxe-gold)" }} />
                    </div>

                    {/* Label */}
                    <h3
                      className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: "var(--luxe-gold)" }}
                    >
                      {card.label}
                    </h3>

                    {/* Value */}
                    <p className="break-words text-base font-semibold text-white sm:text-lg">
                      {card.value}
                    </p>
                  </div>
                </a>
              </motion.div>
            );
          })}
          desktopGridClassName="grid lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16"
        />

        {/* Send Details Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, delay: shouldReduceMotion ? 0 : 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-xl border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy)] p-6 sm:p-8">
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(circle at 85% 0%, var(--luxe-gold-soft), transparent 55%)" }}
            />

            <div className="relative">
              <span
                className="mb-2 inline-block text-[11px] font-semibold uppercase tracking-[0.25em]"
                style={{ color: "var(--luxe-gold)" }}
              >
                Project Details
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl text-white mb-6">
                Send Project Details
              </h3>

              <div className="space-y-6">
                {/* Solution Type */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">
                    What solution do you need?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {solutionTypes.map((solution) => (
                      <button
                        key={solution}
                        onClick={() => setSelectedSolution(solution === selectedSolution ? null : solution)}
                        className={cn(
                          "px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-300",
                          selectedSolution === solution
                            ? "border-[var(--luxe-gold)] bg-[var(--luxe-gold-soft)] text-zinc-100"
                            : "border-[var(--luxe-navy-border)] bg-[var(--luxe-navy-light)] text-white hover:border-[var(--luxe-navy-lighter)]"
                        )}
                      >
                        {solution}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Space Type */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">
                    Space Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {spaceTypes.map((space) => (
                      <button
                        key={space}
                        onClick={() => setSelectedSpace(space === selectedSpace ? null : space)}
                        className={cn(
                          "px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-300",
                          selectedSpace === space
                            ? "border-[var(--luxe-gold)] bg-[var(--luxe-gold-soft)] text-zinc-100"
                            : "border-[var(--luxe-navy-border)] bg-[var(--luxe-navy-light)] text-white hover:border-[var(--luxe-navy-lighter)]"
                        )}
                      >
                        {space}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label htmlFor="location" className="block text-sm font-semibold text-white mb-2">
                    Location (optional)
                  </label>
                  <Input
                    id="location"
                    type="text"
                    placeholder="e.g., Abbottabad, Mansehra"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy-light)] text-white placeholder:text-zinc-500 focus-visible:border-[var(--luxe-gold)] focus-visible:ring-0"
                  />
                </div>

                {/* Note */}
                <div>
                  <label htmlFor="note" className="block text-sm font-semibold text-white mb-2">
                    Additional Details (optional)
                  </label>
                  <Textarea
                    id="note"
                    rows={4}
                    placeholder="Tell us more about your requirements..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="resize-none border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy-light)] text-white placeholder:text-zinc-500 focus-visible:border-[var(--luxe-gold)] focus-visible:ring-0"
                  />
                </div>

                {/* CTAs */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <Button
                    onClick={handleWhatsApp}
                    className="w-full rounded-lg font-semibold border-0 transition-all duration-300"
                    style={{ backgroundColor: "var(--luxe-gold)", color: "#09090b" }}
                    size="lg"
                  >
                    <Send className="mr-2 w-4 h-4" />
                    Send on WhatsApp
                  </Button>
                  <Button
                    onClick={handleEmail}
                    variant="outline"
                    className="w-full rounded-lg border-2 bg-transparent font-semibold hover:bg-transparent transition-all duration-300"
                    style={{ borderColor: "var(--luxe-gold)", color: "var(--luxe-gold)" }}
                    size="lg"
                  >
                    <Mail className="mr-2 w-4 h-4" />
                    Send via Email
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
