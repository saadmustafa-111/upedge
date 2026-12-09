"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Zap,
  Code,
  Shield,
  Smartphone,
  MessageCircle,
  Mail,
  Check,
  Star,
  ClipboardList,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { WHATSAPP_NUMBER, EMAIL } from "@/lib/constants";

// Department Types
type Department = "security" | "digital";

// Package Types
interface Package {
  id: string;
  name: string;
  icon: typeof Zap;
  recommended?: boolean;
  shortDesc: string;
  customerFeeling: string;
  bestFor: string;
  includes: string[];
  technicalDetails?: string;
}

// Security Packages
const securityPackages: Package[] = [
  {
    id: "essential-security",
    name: "Essential Security",
    icon: Shield,
    shortDesc: "2–4 cameras",
    customerFeeling: "I need basic coverage for entry points.",
    bestFor: "Small shops, homes, single entry points",
    includes: [
      "2–4 cameras (Analog/Wi-Fi/IP based on budget)",
      "Basic DVR/NVR recorder",
      "Mobile app viewing",
      "Night vision coverage",
      "1 week storage",
    ],
    technicalDetails: "System recommendation based on budget + wiring preference",
  },
  {
    id: "standard-security",
    name: "Standard Security",
    icon: Shield,
    shortDesc: "4 cameras",
    customerFeeling: "I want clear coverage of key areas.",
    bestFor: "Retail stores, small offices, clinics",
    includes: [
      "4 IP cameras (Wi-Fi if wiring difficult)",
      "HD quality recording",
      "Advanced mobile app",
      "Motion detection alerts",
      "2 weeks storage",
      "Professional installation",
    ],
    technicalDetails: "IP cameras recommended, Wi-Fi option available",
  },
  {
    id: "recommended-security",
    name: "Recommended Security",
    icon: Shield,
    recommended: true,
    shortDesc: "6–8 cameras",
    customerFeeling: "I want complete indoor + outdoor monitoring.",
    bestFor: "Medium businesses, warehouses, multi-room spaces",
    includes: [
      "6–8 IP cameras (indoor + outdoor)",
      "Full HD recording",
      "Extended storage (1 month)",
      "Smart motion zones",
      "Weatherproof outdoor cameras",
      "Multiple user access",
      "Free maintenance (3 months)",
    ],
    technicalDetails: "IP cameras best choice for quality + features",
  },
  {
    id: "advanced-security",
    name: "Advanced Security",
    icon: Shield,
    shortDesc: "8–16+ cameras",
    customerFeeling: "I need enterprise-grade surveillance.",
    bestFor: "Large facilities, multi-location businesses",
    includes: [
      "8–16+ cameras (IP/hybrid analytics)",
      "4K quality options",
      "License plate recognition",
      "Face detection (optional)",
      "Cloud backup option",
      "Centralized monitoring",
      "24/7 support + maintenance",
    ],
    technicalDetails: "Advanced IP with analytics capabilities",
  },
];

// Digital Packages
const digitalPackages: Package[] = [
  {
    id: "essential-digital",
    name: "Essential Digital",
    icon: Code,
    shortDesc: "Basic Presence",
    customerFeeling: "I just want to be visible online.",
    bestFor: "Small shops, startups, service providers",
    includes: [
      "Basic business website/landing page",
      "Google Business setup",
      "Basic digital presence",
      "Simple contact & inquiry form",
      "Mobile-responsive design",
      "Domain + hosting setup",
    ],
    technicalDetails: "5-page website + Google listing",
  },
  {
    id: "standard-digital",
    name: "Standard Digital",
    icon: Code,
    shortDesc: "Professional Tools",
    customerFeeling: "I want tools to manage my business better.",
    bestFor: "Retail stores, clinics, offices",
    includes: [
      "Professional website",
      "Basic management software",
      "Online inquiry & lead handling",
      "Email & basic automation",
      "Performance & security setup",
      "Training session",
    ],
    technicalDetails: "Website + basic management dashboard",
  },
  {
    id: "recommended-digital",
    name: "Recommended Digital",
    icon: Code,
    recommended: true,
    shortDesc: "Business Automation",
    customerFeeling: "I want my business organized and automated.",
    bestFor: "Retail chains, schools, service companies",
    includes: [
      "Custom software solution",
      "POS / Inventory / Billing system",
      "Website + admin dashboard",
      "Reporting & analytics",
      "User training & documentation",
      "Mobile app (optional)",
      "6 months support",
    ],
    technicalDetails: "Full custom system + integrations",
  },
  {
    id: "advanced-digital",
    name: "Advanced Digital",
    icon: Code,
    shortDesc: "Digital Transformation",
    customerFeeling: "I want complete digital transformation.",
    bestFor: "Large organizations, multi-location businesses",
    includes: [
      "Fully customized ecosystem",
      "Cloud-based systems",
      "Multi-branch management",
      "Integrations (payments, ERP, CRM)",
      "Data security & backups",
      "Ongoing technical support",
      "Scalable architecture",
    ],
    technicalDetails: "Enterprise ecosystem + cloud infrastructure",
  },
];

// Shared style fragments
const tileBase =
  "relative rounded-lg border-2 px-3 py-2.5 text-sm font-semibold transition-all duration-200 sm:px-4 sm:py-3 text-left";
const tileUnselected =
  "border-zinc-200 bg-white text-foreground hover:border-zinc-300 dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)] dark:text-white dark:hover:border-[var(--luxe-navy-lighter)]";
const tileSelected = "border-[var(--luxe-gold)] bg-[var(--luxe-gold-soft)] text-zinc-950 dark:text-white";

function StepBadge({ number }: { number: number }) {
  return (
    <span
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold sm:h-8 sm:w-8 sm:text-sm"
      style={{ borderColor: "var(--luxe-gold)", color: "var(--luxe-gold)" }}
    >
      {number}
    </span>
  );
}

export function Blueprint() {
  const shouldReduceMotion = useReducedMotion();

  // State
  const [selectedDepartment, setSelectedDepartment] = useState<Department>("security");
  const [spaceType, setSpaceType] = useState("");
  const [size, setSize] = useState("");
  const [location, setLocation] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("");

  // Department-specific options
  const [budgetFocus, setBudgetFocus] = useState(""); // For security
  const [cablingPreference, setCablingPreference] = useState(""); // For security
  const [businessType, setBusinessType] = useState(""); // For digital
  const [mainGoal, setMainGoal] = useState(""); // For digital

  const departments = [
    { id: "security" as Department, label: "Security", icon: Shield },
    { id: "digital" as Department, label: "Digital", icon: Smartphone },
  ];

  const getCurrentPackages = (): Package[] => {
    switch (selectedDepartment) {
      case "security": return securityPackages;
      case "digital": return digitalPackages;
    }
  };

  const getSystemRecommendation = () => {
    if (selectedDepartment === "security" && selectedPackage) {
      if (cablingPreference === "wired" && budgetFocus === "budget") {
        return "Analog cameras (cost-effective, wired)";
      } else if (cablingPreference === "wired" && (budgetFocus === "balanced" || budgetFocus === "premium")) {
        return "IP cameras (best quality, wired)";
      } else if (cablingPreference === "wireless") {
        return "Wi-Fi cameras (no wiring needed)";
      }
    }
    return null;
  };

  const generateWhatsAppMessage = () => {
    const pkg = getCurrentPackages().find(p => p.id === selectedPackage);
    if (!pkg) return "";

    let message = `*${selectedDepartment.toUpperCase()} SYSTEM INQUIRY*\n\n`;
    message += `*Package:* ${pkg.name}\n`;

    // For Digital, don't mention space/size
    if (selectedDepartment !== "digital") {
      message += `*Space:* ${spaceType || "Not specified"} - ${size || "Not specified"}\n`;
    }

    if (location) message += `*Location:* ${location}\n`;
    message += `\n*What's Included:*\n`;
    pkg.includes.forEach(item => {
      message += `✓ ${item}\n`;
    });

    if (selectedDepartment === "security") {
      if (budgetFocus) message += `\n*Budget Focus:* ${budgetFocus}\n`;
      if (cablingPreference) message += `*Cabling:* ${cablingPreference}\n`;
      const recommendation = getSystemRecommendation();
      if (recommendation) message += `*Recommended:* ${recommendation}\n`;
    }

    if (selectedDepartment === "digital") {
      if (businessType) message += `\n*Business Type:* ${businessType}\n`;
      if (mainGoal) message += `*Main Goal:* ${mainGoal}\n`;
    }

    message += `\n_Please confirm site survey / next steps._`;
    return encodeURIComponent(message);
  };

  const handleWhatsApp = () => {
    const message = generateWhatsAppMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const handleEmail = () => {
    const pkg = getCurrentPackages().find(p => p.id === selectedPackage);
    const subject = encodeURIComponent(`${selectedDepartment.toUpperCase()} System Inquiry - ${pkg?.name}`);
    const body = generateWhatsAppMessage().replace(/%0A/g, '%0D%0A');
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const isFormComplete = () => {
    if (selectedDepartment === "digital") {
      // For digital, only need business type, goal, and package
      return businessType && mainGoal && selectedPackage;
    }
    // For physical departments (security)
    return spaceType && size && selectedPackage;
  };

  return (
    <section
      id="blueprint"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-20 dark:bg-[var(--luxe-navy)]"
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
            Instant Recommendation
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4 sm:mb-6">
            <span className="text-zinc-950 dark:text-white">30-Second Blueprint</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground dark:text-slate-300 leading-relaxed">
            Answer a few quick questions and get an instant recommendation for your perfect system package.
          </p>
        </motion.div>

        {/* Department Track Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          className="max-w-md mx-auto mb-10 sm:mb-14"
        >
          <div className="relative rounded-lg border border-zinc-200 bg-white p-1.5 dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)] sm:p-2">
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              {departments.map((dept) => {
                const Icon = dept.icon;
                const isSelected = selectedDepartment === dept.id;
                return (
                  <button
                    key={dept.id}
                    onClick={() => {
                      setSelectedDepartment(dept.id);
                      setSelectedPackage("");
                    }}
                    className={cn(
                      "relative px-3 py-3 sm:px-4 sm:py-4 text-sm font-semibold rounded-md transition-all duration-200 flex items-center justify-center gap-2",
                      isSelected
                        ? "bg-[var(--luxe-navy)] text-white dark:bg-white dark:text-zinc-950"
                        : "text-muted-foreground hover:bg-zinc-50 hover:text-foreground dark:hover:bg-[var(--luxe-navy-light)]"
                    )}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: isSelected ? "var(--luxe-gold)" : undefined }}
                    />
                    <span>{dept.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 max-w-7xl mx-auto">

          {/* Left Column - Steps */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
            className="space-y-7 sm:space-y-9"
          >
            {/* For Digital: Different workflow */}
            {selectedDepartment === "digital" ? (
              <>
                {/* Step 1: Business Type */}
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="flex items-center gap-3 text-base sm:text-lg lg:text-xl font-bold text-foreground dark:text-white">
                    <StepBadge number={1} />
                    What&apos;s your business type?
                  </h3>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {["Retail", "Medical/Clinic", "Service", "School/Education", "Manufacturing", "Other"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setBusinessType(type)}
                        className={cn(tileBase, businessType === type ? tileSelected : tileUnselected)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Main Goal */}
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="flex items-center gap-3 text-base sm:text-lg lg:text-xl font-bold text-foreground dark:text-white">
                    <StepBadge number={2} />
                    What&apos;s your main goal?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                    {[
                      { value: "visibility", label: "Online Visibility" },
                      { value: "manage", label: "Manage Sales" },
                      { value: "automation", label: "Full Automation" },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setMainGoal(option.value)}
                        className={cn(
                          tileBase,
                          "text-center",
                          mainGoal === option.value ? tileSelected : tileUnselected
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* For Physical Systems: Space & Size workflow */}
                {/* Step 1: Space Type */}
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="flex items-center gap-3 text-base sm:text-lg lg:text-xl font-bold text-foreground dark:text-white">
                    <StepBadge number={1} />
                    Choose your space
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                    {["Home", "Shop", "Office", "School", "Warehouse", "Other"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setSpaceType(type)}
                        className={cn(tileBase, spaceType === type ? tileSelected : tileUnselected)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Size */}
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="flex items-center gap-3 text-base sm:text-lg lg:text-xl font-bold text-foreground dark:text-white">
                    <StepBadge number={2} />
                    Pick the size
                  </h3>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {["Small", "Medium", "Large"].map((sizeOption) => (
                      <button
                        key={sizeOption}
                        onClick={() => setSize(sizeOption)}
                        className={cn(
                          tileBase,
                          "text-center",
                          size === sizeOption ? tileSelected : tileUnselected
                        )}
                      >
                        {sizeOption}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Step 3: Package Selection */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="flex items-center gap-3 text-base sm:text-lg lg:text-xl font-bold text-foreground dark:text-white">
                <StepBadge number={3} />
                Select your package
              </h3>
              <div className="flex flex-wrap gap-2">
                {getCurrentPackages().map((pkg) => {
                  const isSelected = selectedPackage === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      onClick={() => setSelectedPackage(pkg.id)}
                      className={cn(
                        "relative rounded-full border-2 px-3 py-2 text-sm font-semibold transition-all duration-200 sm:px-4 sm:py-2.5",
                        isSelected
                          ? "border-[var(--luxe-gold)] bg-[var(--luxe-gold-soft)] text-zinc-900 dark:text-zinc-100"
                          : "border-zinc-200 bg-white text-foreground dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)] dark:text-white hover:border-zinc-300 dark:hover:border-[var(--luxe-navy-lighter)]"
                      )}
                    >
                      {pkg.name}
                      {pkg.recommended && (
                        <Star className="inline-block w-3 h-3 ml-1.5 fill-current" style={{ color: "var(--luxe-gold)" }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Department-specific additional options */}
            {selectedDepartment === "security" && spaceType && size && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="flex items-center gap-3 text-base sm:text-lg lg:text-xl font-bold text-foreground dark:text-white">
                  <StepBadge number={4} />
                  Preferences <span className="text-sm font-normal text-muted-foreground">(Optional)</span>
                </h3>
                <div className="space-y-3 pl-10 sm:pl-11">
                  <div>
                    <label className="block text-xs sm:text-sm text-muted-foreground dark:text-slate-400 mb-2">
                      Budget Focus
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { value: "budget", label: "Budget" },
                        { value: "balanced", label: "Balanced" },
                        { value: "premium", label: "Premium" },
                      ].map((option) => {
                        const isSelected = budgetFocus === option.value;
                        return (
                          <button
                            key={option.value}
                            onClick={() => setBudgetFocus(option.value)}
                            className={cn(
                              "rounded-full border-2 px-3 py-1.5 text-xs font-medium transition-all",
                              isSelected
                                ? "border-[var(--luxe-gold)] bg-[var(--luxe-gold-soft)] text-zinc-900 dark:text-zinc-100"
                                : "border-zinc-200 bg-white text-foreground dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)] dark:text-white hover:border-zinc-300 dark:hover:border-[var(--luxe-navy-lighter)]"
                            )}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm text-muted-foreground dark:text-slate-400 mb-2">
                      Cabling
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { value: "wired", label: "Wired" },
                        { value: "wireless", label: "No wiring" },
                      ].map((option) => {
                        const isSelected = cablingPreference === option.value;
                        return (
                          <button
                            key={option.value}
                            onClick={() => setCablingPreference(option.value)}
                            className={cn(
                              "rounded-full border-2 px-3 py-1.5 text-xs font-medium transition-all",
                              isSelected
                                ? "border-[var(--luxe-gold)] bg-[var(--luxe-gold-soft)] text-zinc-900 dark:text-zinc-100"
                                : "border-zinc-200 bg-white text-foreground dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)] dark:text-white hover:border-zinc-300 dark:hover:border-[var(--luxe-navy-lighter)]"
                            )}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

          </motion.div>

          {/* Right Column - Result Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          >
            <div className="relative overflow-hidden rounded-xl border border-[var(--luxe-navy-border)] bg-[var(--luxe-navy)] lg:sticky lg:top-24">
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: "radial-gradient(circle at 85% 0%, var(--luxe-gold-soft), transparent 55%)" }}
              />

              <div className="relative p-6 sm:p-8">
                {/* Header */}
                <div className="mb-5 sm:mb-6">
                  <span
                    className="mb-2 inline-block text-[11px] font-semibold uppercase tracking-[0.25em]"
                    style={{ color: "var(--luxe-gold)" }}
                  >
                    {selectedPackage ? "Your Selection" : "Instant Recommendation"}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl text-white">
                    {selectedPackage
                      ? getCurrentPackages().find(p => p.id === selectedPackage)?.name
                      : "Select a Package"}
                  </h3>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="h-px w-8 bg-[var(--luxe-navy-border)]" />
                    <span className="text-xs" style={{ color: "var(--luxe-gold)" }}>✦</span>
                    <span className="h-px flex-1 bg-[var(--luxe-navy-border)]" />
                  </div>
                </div>

                {/* Results */}
                {selectedPackage ? (
                  <>
                    <div className="space-y-5">
                      {/* Package Details */}
                      {(() => {
                        const pkg = getCurrentPackages().find(p => p.id === selectedPackage);
                        if (!pkg) return null;

                        return (
                          <>
                            <div>
                              <div className="text-xs sm:text-sm text-zinc-500 mb-1">
                                Package Type
                              </div>
                              <div className="font-heading text-2xl sm:text-3xl text-white">
                                {pkg.shortDesc}
                              </div>
                            </div>

                            <div>
                              <div className="text-xs sm:text-sm text-zinc-500 mb-2">
                                What&apos;s Included
                              </div>
                              <div className="space-y-2">
                                {pkg.includes.map((item, idx) => (
                                  <div key={idx} className="flex items-start gap-2">
                                    <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--luxe-gold)" }} />
                                    <span className="text-xs sm:text-sm text-zinc-200">
                                      {item}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {spaceType && (
                              <div>
                                <div className="text-xs sm:text-sm text-zinc-500 mb-1">
                                  Space Type
                                </div>
                                <div className="text-base sm:text-lg font-semibold text-white">
                                  {spaceType} {size && `- ${size}`}
                                </div>
                              </div>
                            )}

                            {getSystemRecommendation() && (
                              <div className="rounded-lg border p-4" style={{ borderColor: "var(--luxe-gold-soft)", backgroundColor: "var(--luxe-gold-soft)" }}>
                                <div className="flex items-start gap-2">
                                  <Zap className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--luxe-gold)" }} />
                                  <div>
                                    <div className="mb-1 text-xs font-semibold" style={{ color: "var(--luxe-gold)" }}>
                                      Smart Recommendation
                                    </div>
                                    <div className="text-sm text-white">
                                      {getSystemRecommendation()}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}

                            <div className="border-l-2 pl-3 text-xs italic text-zinc-400" style={{ borderColor: "var(--luxe-gold)" }}>
                              &ldquo;{pkg.customerFeeling}&rdquo;
                            </div>

                            <div>
                              <div className="text-xs sm:text-sm text-zinc-500 mb-1">
                                Best For
                              </div>
                              <div className="text-sm font-medium text-white">
                                {pkg.bestFor}
                              </div>
                            </div>
                          </>
                        );
                      })()}
                    </div>

                    <Separator className="my-5 bg-[var(--luxe-navy-border)] sm:my-6" />

                    {/* CTAs */}
                    {isFormComplete() && (
                      <div className="space-y-2.5 sm:space-y-3">
                        <Button
                          onClick={handleWhatsApp}
                          className="w-full rounded-lg font-semibold text-sm sm:text-base border-0"
                          style={{ backgroundColor: "var(--luxe-gold)", color: "#09090b" }}
                          size="lg"
                        >
                          <MessageCircle className="mr-2 w-4 h-4" />
                          Send plan on WhatsApp
                        </Button>
                        <Button
                          onClick={handleEmail}
                          variant="outline"
                          className="w-full rounded-lg border-2 bg-transparent font-semibold text-sm sm:text-base hover:bg-transparent"
                          style={{ borderColor: "var(--luxe-gold)", color: "var(--luxe-gold)" }}
                          size="lg"
                        >
                          <Mail className="mr-2 w-4 h-4" />
                          Send by Email
                        </Button>
                      </div>
                    )}

                    {/* Micro line */}
                    <p className="text-center text-[10px] sm:text-xs text-zinc-500 mt-3 sm:mt-4">
                      No spam. No upsell. Just a clean recommendation.
                    </p>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <ClipboardList className="mx-auto mb-4 h-12 w-12 opacity-40" style={{ color: "var(--luxe-gold)" }} />
                    <p className="text-zinc-400">
                      Select department, space, and package to see your recommendation
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
