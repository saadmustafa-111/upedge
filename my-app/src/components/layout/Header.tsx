"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, MessageCircle, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ScrollLink } from "./ScrollLink";
import { ThemeToggle } from "./ThemeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { NAV_ITEMS } from "@/lib/nav";
import {
  SITE_NAME,
  WHATSAPP_URL,
  SERVICE_AREAS,
  SCROLL_THRESHOLD,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const sectionIds = NAV_ITEMS.map((item) => item.id);
  const activeSection = useActiveSection(sectionIds);
  const isScrolled = useScrollPosition(SCROLL_THRESHOLD);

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
    <>
      <header
        className={cn(
          "fixed left-0 right-0 z-50 transition-all duration-500 ease-out",
          isScrolled ? "top-3" : "top-3"
        )}
      >
        <div className="container mx-auto px-2.5 py-3 sm:px-4">
          <div
            className={cn(
              "mx-auto flex max-w-[1400px] items-center gap-2 transition-all duration-500 sm:gap-3 md:gap-4",
              isScrolled ? "min-h-[4.1rem]" : "min-h-[4.5rem]"
            )}
          >
            <ScrollLink
              to="home"
              className="group flex min-w-0 flex-1 items-center gap-2 pr-2 cursor-pointer sm:gap-2.5"
            >
              <div
                className={cn(
                  "relative shrink-0 transition-all duration-500",
                  isScrolled ? "h-8 w-8 md:h-9 md:w-9" : "h-8 w-8 sm:h-9 sm:w-9 md:h-11 md:w-11"
                )}
              >
                <Image
                  src="/logo-mark-transparent.png"
                  alt="Upedge Technologies"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="min-w-0 flex flex-col gap-0.5">
                <span
                  className={cn(
                    "font-heading truncate leading-none tracking-tight text-zinc-900 transition-all duration-500 dark:text-zinc-100",
                    isScrolled
                      ? "max-w-[12.5rem] text-[0.8rem] min-[380px]:max-w-[14rem] min-[380px]:text-[0.84rem] sm:max-w-[15rem] sm:text-[1rem] md:max-w-none md:text-[1.05rem]"
                      : "max-w-[13rem] text-[0.76rem] min-[380px]:max-w-[14.5rem] min-[380px]:text-[0.8rem] sm:max-w-[15rem] sm:text-[1.05rem] md:max-w-none md:text-lg lg:text-[1.3rem]"
                  )}
                >
                  {SITE_NAME}
                </span>
                <span
                  className="h-px w-6 origin-left scale-x-100 transition-all duration-500 group-hover:w-10"
                  style={{ backgroundColor: "var(--luxe-gold)" }}
                />
              </div>
            </ScrollLink>

            <nav
              className={cn(
                "hidden shrink-0 lg:flex items-center gap-0.5 rounded-full border transition-all duration-500",
                isScrolled
                  ? "border-zinc-200 bg-white shadow-[0_10px_30px_rgba(18,18,18,0.06)] dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
                  : "border-transparent bg-white/95 shadow-none dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy)]/95",
                isScrolled ? "px-1.5 py-1.5" : "px-2 py-2"
              )}
            >
              {NAV_ITEMS.map((item) => (
                <ScrollLink
                  key={item.id}
                  to={item.id}
                  className={cn(
                    "relative rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-all duration-300 cursor-pointer whitespace-nowrap focus-ring",
                    isScrolled ? "md:px-3 md:py-2" : "md:px-3.5 md:py-2.5",
                    activeSection === item.id
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  )}
                  style={
                    activeSection === item.id
                      ? { backgroundColor: "var(--luxe-gold-soft)" }
                      : undefined
                  }
                >
                  {item.label}
                </ScrollLink>
              ))}
            </nav>

            <div className="ml-auto hidden shrink-0 items-center gap-2 lg:flex">
              <ThemeToggle />

              <Button
                onClick={handleScrollToContact}
                className={cn(
                  "flex items-center gap-2 rounded-full border-0 font-semibold whitespace-nowrap cursor-pointer transition-all duration-300",
                  isScrolled ? "text-sm px-4 h-10" : "text-sm px-6 h-12"
                )}
                style={{ backgroundColor: "var(--luxe-gold)", color: "#09090b" }}
              >
                <span>Request Site Survey</span>
              </Button>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
              <ThemeToggle />
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 shadow-[0_8px_20px_rgba(18,18,18,0.06)] cursor-pointer transition-all hover:bg-zinc-100 dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy)] dark:text-zinc-100 dark:hover:bg-[var(--luxe-navy-light)]",
                      isScrolled && "shadow-[0_10px_24px_rgba(18,18,18,0.08)]"
                    )}
                  >
                    <Menu className="h-[1.05rem] w-[1.05rem]" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[300px] border-border bg-card pt-20 sm:w-[380px] dark:bg-[var(--luxe-navy)]"
                >
                  <SheetHeader className="mb-6">
                    <SheetTitle className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0">
                        <Image src="/logo-mark-transparent.png" alt="Upedge Technologies" fill className="object-contain" />
                      </div>
                      <span className="font-heading text-lg whitespace-nowrap">{SITE_NAME}</span>
                    </SheetTitle>
                  </SheetHeader>

                  <nav className="flex flex-col gap-1">
                    {NAV_ITEMS.map((item) => (
                      <ScrollLink
                        key={item.id}
                        to={item.id}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer focus-ring",
                          activeSection === item.id
                            ? "text-zinc-950 dark:text-white"
                            : "text-zinc-900 hover:bg-muted dark:text-zinc-100"
                        )}
                        style={
                          activeSection === item.id
                            ? { backgroundColor: "var(--luxe-gold-soft)" }
                            : undefined
                        }
                      >
                        {item.label}
                      </ScrollLink>
                    ))}
                  </nav>

                  <Separator className="my-6 dark:bg-[var(--luxe-navy-border)]" />

                  <div className="space-y-3">
                    <Button
                      onClick={(e) => {
                        handleScrollToContact(e);
                        setMobileMenuOpen(false);
                      }}
                      className="group w-full rounded-full border-0 font-semibold cursor-pointer transition-all duration-300 active:scale-[0.98]"
                      style={{
                        backgroundColor: "var(--luxe-gold)",
                        color: "#09090b",
                        boxShadow: "0 10px 24px -8px rgba(201,162,74,0.55)",
                      }}
                      size="lg"
                    >
                      Request Site Survey
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full rounded-full border-2 bg-transparent font-medium cursor-pointer transition-all duration-300 hover:bg-[var(--luxe-gold-soft)] active:scale-[0.98]"
                      style={{ borderColor: "var(--luxe-gold)", color: "var(--luxe-gold)" }}
                      size="lg"
                      asChild
                    >
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        WhatsApp for Quick Quote
                      </a>
                    </Button>
                  </div>

                  <div className="mt-6 rounded-xl border border-border bg-muted/40 p-4 dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)]">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4" style={{ color: "var(--luxe-gold)" }} />
                      <span className="text-sm font-semibold">Service Areas</span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{SERVICE_AREAS.join(" • ")}</p>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
