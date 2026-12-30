"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { useState } from "react";
import DissectingLogo from "./components/DissectingLogo";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 0.61, 0.36, 1],
      delay,
    },
  }),
};

function Section({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.section
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeInUp}
      custom={delay}
    >
      {children}
    </motion.section>
  );
}

function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/automations", label: "Automations" },
  { href: "/clients", label: "Clients" },
  { href: "/marketing", label: "Marketing" },
  { href: "/youtube-growth", label: "YouTube" },
  { href: "/courses", label: "Courses" },
  { href: "/books", label: "Books" },
  { href: "/about", label: "About" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#080A0F] text-[#EDF1F5]">
      {/* NAV */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#080A0F]/85">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <Link
            href="/"
            className="font-mono text-xs font-medium tracking-[0.3em] text-[#EDF1F5] uppercase"
          >
            NIRAI
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-xs text-[#9AA6B6]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#EDF1F5] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="rounded-[2px] bg-[#E5944E] text-[#080A0F] px-4 py-2 font-medium hover:bg-[#F0A35E] transition-colors"
            >
              Contact
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden font-mono text-xs uppercase tracking-[0.2em] text-[#EDF1F5]"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-[#0E131B] px-6 py-6 flex flex-col gap-4 text-sm text-[#9AA6B6]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#EDF1F5] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-[2px] bg-[#E5944E] text-[#080A0F] px-5 py-2.5 text-sm font-medium"
            >
              <span>Contact Us</span>
              <ArrowIcon size={14} />
            </Link>
          </div>
        )}
      </header>

      <div className="relative isolate">
        {/* HERO: Dissecting logo */}
        <DissectingLogo />

        {/* SECTION 1: Value Props — Asymmetric Sticky Lead + Open Numbered Index */}
        <Section className="py-24 md:py-36 bg-[#080A0F]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#22C3E6]">
                Core Architecture
              </p>
              <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#EDF1F5]">
                Growth engineered as permanent capacity.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#9AA6B6] max-w-md">
                Most firms optimize isolated campaigns. We structure the
                underlying brand, acquisition media, and autonomous operations as
                one coherent system.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/[0.08]">
              {[
                {
                  num: "01",
                  title: "Precision Growth",
                  body: "Architected growth systems that are measurable, repeatable, and compounding—not short-term spikes.",
                },
                {
                  num: "02",
                  title: "Brand as Infrastructure",
                  body: "We embed your brand into the way your business runs, not just how it looks.",
                },
                {
                  num: "03",
                  title: "YouTube Growth Lab",
                  body: "Channels treated like engineered funnels: content, thumbnails, and retention tuned for scale.",
                },
                {
                  num: "04",
                  title: "AI Systems & Agents",
                  body: "AI automations that replace manual workflows and guard the integrity of your growth model.",
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="sm:col-span-2 font-mono text-xs text-[#E5944E] tracking-[0.18em]">
                    {item.num}
                  </span>
                  <h3 className="sm:col-span-4 text-xl font-medium text-[#EDF1F5]">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm sm:text-base leading-relaxed text-[#9AA6B6]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* SECTION 2: Brand & Growth Marketing — Editorial Photography Split */}
        <Section className="py-24 md:py-36 bg-[#0E131B]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E5944E]">
                Brand &amp; Performance
              </p>
              <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#EDF1F5]">
                Strategic marketing built like infrastructure.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#9AA6B6]">
                We design offers, funnels, and media as a single operating
                system—so every new campaign plugs into a structure that already
                works.
              </p>

              <ul className="mt-10 space-y-4 text-sm sm:text-base text-[#EDF1F5]">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-px w-4 bg-[#22C3E6] shrink-0" />
                  <span className="text-[#9AA6B6]">
                    System-first brand and offer architecture
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-px w-4 bg-[#22C3E6] shrink-0" />
                  <span className="text-[#9AA6B6]">
                    Performance funnels tuned for signal over noise
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-px w-4 bg-[#22C3E6] shrink-0" />
                  <span className="text-[#9AA6B6]">
                    Analytics that decision-makers can trust
                  </span>
                </li>
              </ul>

              <div className="mt-10">
                <Link
                  href="/marketing"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#EDF1F5] hover:text-[#E5944E] transition-colors"
                >
                  <span>Explore marketing architecture</span>
                  <ArrowIcon size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden soft-elevation">
                <Image
                  src="/images/architecture-dusk.jpg"
                  alt="Modern steel and glass architecture at dusk"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6C7889]">
                01 / Structural brand &amp; media engineering
              </p>
            </div>
          </div>
        </Section>

        {/* SECTION 3: YouTube Growth — Reversed Photo + Open 2x2 Matrix */}
        <Section className="py-24 md:py-36 bg-[#080A0F]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative aspect-[16/10] w-full overflow-hidden soft-elevation">
                <Image
                  src="/images/studio-night.jpg"
                  alt="Illuminated production studio interior at night"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6C7889]">
                02 / Studio retention &amp; distribution systems
              </p>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#22C3E6]">
                YouTube Growth
              </p>
              <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#EDF1F5]">
                Turn your channel into an acquisition engine.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#9AA6B6]">
                Frameworks for titles, thumbnails, storytelling, and
                retention—customised for your market and business model.
              </p>

              <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                <div className="pt-4 border-t border-white/[0.1]">
                  <p className="font-mono text-[11px] text-[#6C7889] mb-2">
                    01
                  </p>
                  <p className="text-base font-medium text-[#EDF1F5]">
                    Channel audits &amp; design
                  </p>
                </div>
                <div className="pt-4 border-t border-white/[0.1]">
                  <p className="font-mono text-[11px] text-[#6C7889] mb-2">
                    02
                  </p>
                  <p className="text-base font-medium text-[#EDF1F5]">
                    Thumbnail &amp; title testing systems
                  </p>
                </div>
                <div className="pt-4 border-t border-white/[0.1]">
                  <p className="font-mono text-[11px] text-[#6C7889] mb-2">
                    03
                  </p>
                  <p className="text-base font-medium text-[#EDF1F5]">
                    Retention &amp; watch-time engineering
                  </p>
                </div>
                <div className="pt-4 border-t border-white/[0.1]">
                  <p className="font-mono text-[11px] text-[#6C7889] mb-2">
                    04
                  </p>
                  <p className="text-base font-medium text-[#EDF1F5]">
                    Offer &amp; funnel integration
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <Link
                  href="/youtube-growth"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#EDF1F5] hover:text-[#E5944E] transition-colors"
                >
                  <span>See creator results</span>
                  <ArrowIcon size={15} />
                </Link>
              </div>
            </div>
          </div>
        </Section>

        {/* SECTION 4: AI Systems — Subtle Architectural Grid Texture */}
        <Section className="py-24 md:py-36 bg-[#0E131B] grid-texture">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E5944E]">
                AI Systems
              </p>
              <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#EDF1F5]">
                Operationalize growth with AI agents.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#9AA6B6] max-w-lg">
                Templates and full-stack automations that make your growth
                playbook enforce itself across marketing, sales, and content.
              </p>
              <div className="mt-10">
                <Link
                  href="/automations"
                  className="inline-flex items-center gap-3 rounded-[2px] bg-[#E5944E] text-[#080A0F] px-7 py-3.5 text-sm font-medium hover:bg-[#F0A35E] transition-colors"
                >
                  <span>Deploy AI agents</span>
                  <ArrowIcon size={16} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-white/[0.08]">
              <div className="pb-10">
                <p className="font-mono text-xs text-[#22C3E6] uppercase tracking-[0.2em]">
                  Agent 01 / Demand Governance
                </p>
                <h3 className="mt-3 text-2xl font-medium text-[#EDF1F5]">
                  Lead qualification agent
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#9AA6B6]">
                  Scores and routes inbound demand based on your criteria before
                  it hits a calendar, stripping out manual triage.
                </p>
              </div>

              <div className="pt-10">
                <p className="font-mono text-xs text-[#22C3E6] uppercase tracking-[0.2em]">
                  Agent 02 / Media Distribution
                </p>
                <h3 className="mt-3 text-2xl font-medium text-[#EDF1F5]">
                  Content repurposing pipeline
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#9AA6B6]">
                  Converts long-form content into channel-ready assets across
                  platforms automatically while enforcing brand voice.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* SECTION 5: Methodology — Horizontal Editorial Index Rows (No Cards) */}
        <Section className="py-24 md:py-36 bg-[#080A0F]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <div className="max-w-3xl mb-16 md:mb-20">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#22C3E6]">
                Methodology
              </p>
              <h2 className="mt-5 text-[clamp(2.2rem,4.5vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#EDF1F5]">
                Engineered for unprecedented growth.
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#9AA6B6]">
                At NIRAI, we don’t just run campaigns; we build automated,
                data-driven ecosystems designed to scale—stripping away
                guesswork in favor of predictive analytics, visual storytelling,
                and AI systems.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08]">
              {[
                {
                  phase: "Phase 01",
                  title: "Deep-Dive Audit & Algorithmic Alignment",
                  summary:
                    "Before we execute, we analyze analytics, audience retention graphs, and conversion rates to expose exact friction points.",
                  points: [
                    "Metric Mapping: Non-negotiable KPIs tied directly to revenue goals.",
                    "Audience Profiling: Data-backed demographic targeting across every funnel.",
                    "Infrastructure Review: Tech stack preparation for seamless AI integration.",
                  ],
                },
                {
                  phase: "Phase 02",
                  title: "AI-Powered Ecosystem Architecture",
                  summary:
                    "We build the engine—automating commerce operations, course delivery platforms, and lead-nurturing pipelines.",
                  points: [
                    "Automated Commerce & Courses: 24/7 AI-driven dropshipping and learning funnels.",
                    "Prompt-Driven Workflows: Automated customer acquisition and lead nurturing.",
                    "High-End Asset Creation: Cinematic brand visuals that command market authority.",
                  ],
                },
                {
                  phase: "Phase 03",
                  title: "Omnichannel Domination",
                  summary:
                    "We deploy aggressive, algorithm-optimized distribution across YouTube and major social channels.",
                  points: [
                    "Viral Engineering: Data-backed hooks, tight pacing, and crisp visual storytelling.",
                    "Platform-Specific Optimization: Content dynamically shaped for each algorithm.",
                    "Community Cultivation: Converting raw reach into durable, high-intent audiences.",
                  ],
                },
                {
                  phase: "Phase 04",
                  title: "Precision Scaling & Analytics Review",
                  summary:
                    "Launch is only the baseline. We monitor live signals continuously—scaling winners and cutting drag.",
                  points: [
                    "Real-Time Analytics: Transparent reporting focused on decision metrics.",
                    "A/B Iteration: Continuous testing across thumbnails, copy, and funnel steps.",
                    "Hyper-Scaling: Deploying targeted capital once winning unit economics lock in.",
                  ],
                },
              ].map((row) => (
                <div
                  key={row.phase}
                  className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                >
                  <div className="lg:col-span-2">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5944E]">
                      {row.phase}
                    </span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="text-2xl font-medium leading-snug text-[#EDF1F5]">
                      {row.title}
                    </h3>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9AA6B6]">
                      {row.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-6 space-y-4">
                    {row.points.map((pt) => {
                      const [lead, ...rest] = pt.split(":");
                      return (
                        <p
                          key={lead}
                          className="text-sm sm:text-base leading-relaxed text-[#9AA6B6]"
                        >
                          <span className="font-medium text-[#EDF1F5]">
                            {lead}:
                          </span>
                          {rest.join(":")}
                        </p>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* SECTION 6: Metrics Baseline Strip */}
        <Section className="py-24 md:py-32 bg-[#0E131B]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-3 gap-12">
            <div className="pt-6 border-t border-[#E5944E]/60">
              <p className="text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-[-0.03em] text-[#EDF1F5]">
                50+
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#9AA6B6]">
                Channels and brands scaled
              </p>
            </div>
            <div className="pt-6 border-t border-[#22C3E6]/60">
              <p className="text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-[-0.03em] text-[#EDF1F5]">
                78%
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#9AA6B6]">
                Average lift in key metrics
              </p>
            </div>
            <div className="pt-6 border-t border-white/25">
              <p className="text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-[-0.03em] text-[#EDF1F5]">
                198
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#9AA6B6]">
                Automations deployed across clients
              </p>
            </div>
          </div>
        </Section>

        {/* SECTION 7: Final Asymmetric CTA Band (Not Centered) */}
        <Section className="py-24 md:py-36 bg-[#080A0F]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#E5944E]">
                Next Step
              </p>
              <h2 className="mt-5 text-[clamp(2.25rem,4.8vw,4rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#EDF1F5]">
                Ready to turn your brand into infrastructure?
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#9AA6B6] max-w-xl">
                We partner with teams who treat growth as an engineered
                system—not a one-off experiment.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-[2px] bg-[#E5944E] text-[#080A0F] px-8 py-4 text-sm font-medium hover:bg-[#F0A35E] transition-colors"
                >
                  <span>Start a conversation</span>
                  <ArrowIcon size={16} />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-normal text-[#9AA6B6] hover:text-[#EDF1F5] transition-colors"
                >
                  <span>Review services</span>
                  <ArrowIcon size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden soft-elevation">
                <Image
                  src="/images/towers-slate.jpg"
                  alt="Monolithic high-rise steel and glass architecture"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Section>
      </div>

      {/* FOOTER */}
      <footer className="bg-[#080A0F] border-t border-white/[0.08] py-12">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-medium tracking-[0.3em] text-[#EDF1F5] uppercase">
              NIRAI
            </span>
            <span className="font-mono text-[11px] text-[#6C7889]">
              Elevate, Integrate and Authenticate
            </span>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-[#6C7889]">
            <Link href="/about" className="hover:text-[#EDF1F5] transition-colors">
              About
            </Link>
            <Link href="/clients" className="hover:text-[#EDF1F5] transition-colors">
              Clients
            </Link>
            <Link href="/courses" className="hover:text-[#EDF1F5] transition-colors">
              Courses
            </Link>
            <Link href="/books" className="hover:text-[#EDF1F5] transition-colors">
              Books
            </Link>
            <Link href="/contact" className="hover:text-[#EDF1F5] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
