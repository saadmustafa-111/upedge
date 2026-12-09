"use client";

import Image from "next/image";
import { ScrollLink } from "./ScrollLink";
import { SITE_NAME } from "@/lib/constants";
import {
  ADDRESS,
  EMAIL,
  FACEBOOK_PAGE,
  GOOGLE_BUSINESS_NAME,
  PHONE_DISPLAY_PRIMARY,
  PHONE_DISPLAY_SECONDARY,
  PHONE_DISPLAY_TERTIARY,
  PHONE_DISPLAY_QUATERNARY,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
  PHONE_TERTIARY,
  PHONE_QUATERNARY,
  SERVICE_AREAS,
  WHATSAPP_URL,
} from "@/lib/constants";
import { NAV_ITEMS } from "@/lib/nav";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-x-clip border-t border-[var(--luxe-navy-border)] bg-[var(--luxe-navy)] pt-16 pb-8 text-white sm:pt-20 sm:pb-10">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 10% 0%, var(--luxe-gold-soft), transparent 55%)" }}
      />

      <div className="container relative mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.75fr)_minmax(0,0.75fr)] lg:items-start">
            <div className="space-y-5 lg:pr-6">
              <div>
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 shrink-0 sm:h-11 sm:w-11">
                    <Image
                      src="/logo-mark-transparent.png"
                      alt="UpEdge Technologies"
                      fill
                      className="object-contain"
                      sizes="44px"
                    />
                  </div>
                  <p className="text-sm font-medium uppercase tracking-[0.22em] text-white">
                    UpEdge Technologies
                  </p>
                </div>
                <h2 className="font-heading mt-5 text-2xl sm:text-3xl leading-snug text-white">
                  Security, surveillance, access control, and digital systems — under one team.
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-zinc-400">
                Consultations, site surveys, installations, support, and business
                software solutions for homes, shops, offices, warehouses, and
                institutions.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] max-w-full items-center justify-start gap-3 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-300"
                  style={{ backgroundColor: "var(--luxe-gold)", color: "#09090b" }}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 break-words">WhatsApp for Quick Quote</span>
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex min-h-[48px] max-w-full items-center justify-start gap-3 rounded-lg border-2 px-5 py-3 text-sm font-semibold transition-all duration-300 hover:bg-[var(--luxe-navy-light)]"
                  style={{ borderColor: "var(--luxe-gold)", color: "var(--luxe-gold)" }}
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 break-all text-[0.92rem] sm:text-sm">{EMAIL}</span>
                </a>
              </div>
            </div>

            <div>
              <h3
                className="text-[11px] font-semibold uppercase tracking-[0.25em]"
                style={{ color: "var(--luxe-gold)" }}
              >
                Explore
              </h3>
              <div className="mt-5 grid gap-3">
                {NAV_ITEMS.map((item) => (
                  <ScrollLink
                    key={item.id}
                    to={item.id}
                    className="text-sm font-medium text-zinc-300 transition hover:text-white"
                  >
                    {item.label}
                  </ScrollLink>
                ))}
              </div>
            </div>

            <div>
              <h3
                className="text-[11px] font-semibold uppercase tracking-[0.25em]"
                style={{ color: "var(--luxe-gold)" }}
              >
                Contact
              </h3>
              <div className="mt-5 grid gap-3 text-sm text-zinc-300">
                <a href={`tel:${PHONE_PRIMARY}`} className="flex items-start gap-3 transition hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                  <span>{PHONE_DISPLAY_PRIMARY}</span>
                </a>
                <a href={`tel:${PHONE_SECONDARY}`} className="flex items-start gap-3 transition hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                  <span>{PHONE_DISPLAY_SECONDARY}</span>
                </a>
                <a href={`tel:${PHONE_TERTIARY}`} className="flex items-start gap-3 transition hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                  <span>{PHONE_DISPLAY_TERTIARY}</span>
                </a>
                <a href={`tel:${PHONE_QUATERNARY}`} className="flex items-start gap-3 transition hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                  <span>{PHONE_DISPLAY_QUATERNARY}</span>
                </a>
                <a href={`mailto:${EMAIL}`} className="flex min-w-0 items-start gap-3 transition hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                  <span className="min-w-0 break-all">{EMAIL}</span>
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                  <span className="min-w-0 break-words">{ADDRESS}</span>
                </a>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                  <a
                    href={`https://facebook.com/${FACEBOOK_PAGE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-zinc-400 transition hover:text-white"
                  >
                    @{FACEBOOK_PAGE}
                  </a>
                  <a
                    href={`https://www.google.com/search?q=${encodeURIComponent(GOOGLE_BUSINESS_NAME)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 transition hover:text-white"
                  >
                    {GOOGLE_BUSINESS_NAME}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="h-px flex-1" style={{ backgroundColor: "rgba(201,162,74,0.25)" }} />
            <span style={{ color: "var(--luxe-gold)" }}>✦</span>
            <span className="h-px flex-1" style={{ backgroundColor: "rgba(201,162,74,0.25)" }} />
          </div>

          <p className="text-center text-sm leading-7 text-zinc-400">
            Serving {SERVICE_AREAS.join(", ")} and nearby areas with tailored
            recommendations for security, access control, and retail software
            systems.
          </p>

          <div className="flex flex-col gap-3 border-t border-[var(--luxe-navy-border)] pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <div>© {currentYear} {SITE_NAME}. All rights reserved.</div>
            <div className="flex flex-wrap items-center gap-1 text-xs sm:text-sm sm:justify-end">
              <span>Site developed by:</span>
              <span className="font-semibold text-white">UpEdge Technologies</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
