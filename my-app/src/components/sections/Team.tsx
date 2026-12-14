"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { MobileSlider } from "@/components/shared/MobileSlider";

type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
  imageFit: string;
  imageAlt?: string;
  bio: string;
  expertise: string[];
};

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Umair Mustafa",
    role: "Founder, Head of Security Solutions",
    image: "/team/Umair.jpeg",
    imageFit: "object-cover object-top",
    bio: "15 years in CCTV sales, system planning, installation supervision, and quality assurance — leading UpEdge's security work end-to-end.",
    expertise: ["CCTV Planning", "Installation QA", "Project Delivery"],
  },
  {
    id: 2,
    name: "Rameez Raja",
    role: "Co-Founder, Networking Consultant (Remote)",
    image: "/team/avatar-placeholder.svg",
    imageFit: "object-contain p-8",
    bio: "Computer Systems Engineer (UET Peshawar) with 10 years in networking and IT infrastructure, ensuring stable connectivity across every system.",
    expertise: ["Network Architecture", "Infrastructure", "System Integration"],
  },
  {
    id: 3,
    name: "Saad Mustafa",
    role: "Lead Software & Digital Solutions Engineer",
    image: "/team/saad.jpeg",
    imageFit: "object-cover object-center",
    bio: "Lead software engineer driving development, automation, and integrations — websites, POS, eCommerce, and dashboards.",
    expertise: ["Software Systems", "Automation", "Integrations"],
  },
  {
    id: 4,
    name: "Mubarak Ali",
    role: "Full Stack Engineer",
    image: "/team/Mubarak.png",
    imageFit: "object-cover object-top",
    bio: "Builds and ships end-to-end web applications — from robust backend APIs to polished, responsive front-end interfaces for UpEdge's clients.",
    expertise: ["Full-Stack Development", "API Integrations", "Web Apps"],
  },
  {
    id: 5,
    name: "Nayab Arif",
    role: "SEO Specialist",
    image: "/team/avatar-placeholder-female.svg",
    imageFit: "object-contain p-8",
    imageAlt: "Nayab Arif, SEO Specialist",
    bio: "SEO specialist focused on local search visibility — keyword research, on-page optimization, and Google Business Profile growth for client businesses.",
    expertise: ["SEO Strategy", "Local SEO", "On-Page SEO"],
  },
];

function TeamCard({
  member,
  mobile = false,
}: {
  member: TeamMember;
  mobile?: boolean;
}) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1 dark:border-[var(--luxe-navy-border)] dark:bg-[var(--luxe-navy-light)]">
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle at 85% 0%, var(--luxe-gold-soft), transparent 55%)" }}
      />

      <div className="relative w-full overflow-hidden bg-zinc-100 aspect-[4/5] dark:bg-[var(--luxe-navy)]">
        <Image
          src={member.image}
          alt={member.imageAlt ?? member.name}
          fill
          className={cn(
            "transition-transform duration-500 group-hover:scale-[1.04]",
            member.image.includes("avatar-placeholder")
              ? "object-contain p-8 text-zinc-300 dark:text-zinc-700"
              : member.imageFit
          )}
          sizes={mobile ? "(max-width: 768px) 88vw, 420px" : "(max-width: 1280px) 33vw, 20vw"}
        />
        {!member.image.includes("avatar-placeholder") && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 45%)" }}
          />
        )}
        <span
          className="absolute bottom-0 left-0 h-[3px] w-10 transition-all duration-500 group-hover:w-full"
          style={{ backgroundColor: "var(--luxe-gold)" }}
        />
      </div>

      <div className={cn("relative flex flex-1 flex-col", mobile ? "px-5 py-5" : "px-5 py-6 lg:px-6 lg:py-7")}>
        <p
          className="text-[0.68rem] font-semibold uppercase leading-snug tracking-[0.14em] min-h-[2lh]"
          style={{ color: "var(--luxe-gold)" }}
        >
          {member.role}
        </p>

        <h3 className={cn("font-heading mt-2 text-zinc-950 dark:text-white", mobile ? "text-xl" : "text-xl lg:text-2xl")}>
          {member.name}
        </h3>

        <p className="mt-3 flex-grow text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {member.bio}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-200 pt-4 dark:border-[var(--luxe-navy-border)]">
          {member.expertise.map((skill, idx) => (
            <span
              key={idx}
              className="rounded-full border px-2.5 py-1 text-[10px] font-medium text-zinc-700 dark:text-zinc-300"
              style={{ borderColor: "rgba(201,162,74,0.3)", backgroundColor: "var(--luxe-gold-soft)" }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Team() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-20 dark:bg-black"
    >
      <div className="relative container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <span
            className="mb-3 inline-block text-[11px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "var(--luxe-gold)" }}
          >
            The People Behind UpEdge
          </span>
          <h2 className="font-heading mb-4 text-3xl tracking-tight sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-zinc-950 dark:text-white">Meet the Team</span>
          </h2>
          <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-200 sm:text-lg md:text-xl">
            A specialist team behind every installation and system we deliver.
          </p>
        </motion.div>

        <div className="mx-auto hidden max-w-7xl auto-rows-fr items-stretch gap-6 md:grid md:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-5 xl:gap-5">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: shouldReduceMotion ? 0.3 : 0.6,
                delay: shouldReduceMotion ? 0 : index * 0.1,
              }}
              className="h-full"
            >
              <TeamCard member={member} />
            </motion.div>
          ))}
        </div>

        <div className="md:hidden">
          <MobileSlider
            items={teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0.3 : 0.6,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
                className="h-full px-1"
              >
                <TeamCard member={member} mobile />
              </motion.div>
            ))}
            desktopGridClassName="grid gap-6"
            showDots={true}
            itemClassName="!ring-0 !shadow-none transition-all duration-500"
          />
        </div>
      </div>
    </section>
  );
}
