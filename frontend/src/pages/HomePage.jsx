import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from 'lucide-react';
import {
  BRAND,
  ECOSYSTEM_PILLARS,
  HIGHLIGHTS,
  METRICS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICE_PILLARS,
  TECH_STACK,
  TESTIMONIALS,
} from '../data/siteData';
import {
  AnimatedCounter,
  Button,
  Container,
  Eyebrow,
  Reveal,
  SectionHeader,
} from '../components/UI';
import { EditorialChristmasTree, NorthStar } from '../components/ChristmasOverlay';
import { fetchAvailability } from '../lib/api';

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured).slice(0, 6);
const HIGHLIGHT_INTERVAL_MS = 4500;

export default function HomePage() {
  const [openPillar, setOpenPillar] = useState(SERVICE_PILLARS[0].id);
  const [activeStep, setActiveStep] = useState(0);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const [highlightPaused, setHighlightPaused] = useState(false);
  const [activeStackCat, setActiveStackCat] = useState('All');
  const [availability, setAvailability] = useState({
    monthlyCapacity: BRAND.monthlyCapacity,
    slotsRemaining: BRAND.slotsRemaining,
  });

  useEffect(() => {
    let active = true;
    fetchAvailability()
      .then((data) => {
        if (active && typeof data?.slotsRemaining === 'number' && typeof data?.monthlyCapacity === 'number') {
          setAvailability(data);
        }
      })
      .catch(() => {
        // Keep static BRAND defaults if backend is offline.
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (highlightPaused) return;
    const timer = window.setInterval(() => {
      setHighlightIdx((i) => (i + 1) % HIGHLIGHTS.length);
    }, HIGHLIGHT_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [highlightIdx, highlightPaused]);

  const currentHighlight = HIGHLIGHTS[highlightIdx];

  const visibleStack =
    activeStackCat === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((s) => s.category === activeStackCat);

  return (
    <div className="bg-white text-[#11122E]">
      {/* 1. ARCHITECTURAL DARK HERO */}
      <section className="relative overflow-hidden bg-[#0B0C20] pt-[106px] pb-12 text-white sm:pt-[124px] sm:pb-16 lg:pt-[134px] lg:pb-16">
        {/* Real Brand Identity Glass Planes Artwork */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/brand/hero-crimson-planes.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-right opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C20] via-[#0B0C20]/86 to-[#0B0C20]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C20] via-transparent to-[#0B0C20]/70" />
        </div>

        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[42px] font-extrabold leading-[0.92] tracking-[-0.03em] text-white sm:text-[66px] lg:text-[86px]"
              >
                Technology that moves your business forward.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-5 max-w-xl text-[15.5px] leading-[1.6] text-[#D1D8DE]/90 sm:mt-6 sm:text-[18px]"
              >
                A scalable high-tech partner uniting software engineering, AI &amp; automation, brand design, and digital growth inside one disciplined ecosystem.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              >
                <Button to="/contact" variant="primary" size="lg" arrow className="w-full sm:w-auto">
                  Start a Project
                </Button>
                <Button to="/services" variant="outline-light" size="lg" className="w-full sm:w-auto">
                  Explore Our Services
                </Button>
              </motion.div>

              {/* Compact Inline Studio Intake Bar (never covers the Christmas tree) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3 }}
                className="mt-8 flex max-w-xl flex-col gap-3 border border-white/15 bg-[#11122E]/85 px-5 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#FB3450]">
                    <span className="h-1.5 w-1.5 bg-[#FB3450]" />
                    Open
                  </span>
                  <span className="font-display text-[22px] font-bold leading-none text-white sm:text-[24px]">
                    {availability.slotsRemaining} of {availability.monthlyCapacity} Slots Left
                  </span>
                </div>
                <Link
                  to="/contact"
                  className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-white transition-colors hover:text-[#FB3450]"
                >
                  <span>Reserve a Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            {/* Unobstructed Christmas Tree Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-end justify-center lg:col-span-5 lg:justify-end"
            >
              <EditorialChristmasTree className="h-[300px] w-auto sm:h-[400px] lg:h-[470px]" />
            </motion.div>
          </div>

          {/* Ecosystem Architecture Row (sits cleanly below the tree base) */}
          <div className="mt-8 border-t border-white/15 pt-6 sm:mt-10 sm:pt-7">
            <div className="grid gap-px bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
              {ECOSYSTEM_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  className="bg-[#0B0C20]/92 p-5 transition-colors hover:bg-[#11122E] sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#FB3450]">0{idx + 1}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                      Ecosystem
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[23px] font-bold text-white sm:mt-3 sm:text-[26px]">{pillar.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#D1D8DE]/75">
                    {pillar.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 2. TRUST & VERIFIED METRICS STRIP */}
      <section className="border-b border-[#D1D8DE] bg-white">
        <Container className="px-0 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-px bg-[#D1D8DE] lg:grid-cols-4">
            {METRICS.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.05} className="bg-white px-5 py-7 sm:px-6 sm:py-9 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <div className="font-display text-[44px] font-extrabold leading-none text-[#11122E] sm:text-[58px] lg:text-[64px]">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </div>
                <p className="mt-2 font-sans text-[12px] font-bold uppercase tracking-[0.04em] text-[#D90D29] sm:text-[14px]">
                  {item.label}
                </p>
                <p className="mt-1 text-[12px] leading-[1.45] text-[#50556D] sm:text-[13px]">{item.note}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. WHAT IS MKAVS? — Editorial Brand Split */}
      <section className="bg-[#F8F9FB] py-14 sm:py-20 lg:py-28">
        <Container>
          <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden bg-[#11122E]">
                <img
                  src="/images/brand/glass-card-hand.jpg"
                  alt="mKavs emblem etched in glowing crimson glass"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0C20]/90 via-[#0B0C20]/40 to-transparent p-6">
                  <p className="font-display text-[24px] font-bold text-white">
                    Built to stay unmistakable from favicon to enterprise.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <Eyebrow tone="red" className="mb-4">
                What Is mKavs?
              </Eyebrow>
              <h2 className="font-display text-[36px] font-extrabold leading-[0.96] text-[#11122E] sm:text-[54px] lg:text-[66px]">
                We are not just a design, development, or marketing agency.
              </h2>
              <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.65] text-[#50556D] sm:mt-6 sm:text-[17px]">
                Separate freelancers build separate pieces, and nobody owns the result.
              </p>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.65] text-[#50556D] sm:text-[17px]">
                <strong className="font-semibold text-[#11122E]">mKavs connects the whole journey,</strong> taking you from idea to product, automation, and growth under one roof.
              </p>

              <div className="mt-9 grid gap-4 border-t border-[#D1D8DE] pt-8 sm:grid-cols-3">
                {[
                  { label: '01 / Build', text: 'Websites, apps, SaaS & custom portals.' },
                  { label: '02 / Position', text: 'Identities, UI systems & brand voice.' },
                  { label: '03 / Expand', text: 'SEO, AI workflows & enterprise scale.' },
                ].map((col) => (
                  <div key={col.label}>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D90D29]">
                      {col.label}
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.5] text-[#11122E]">{col.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
                <Button to="/about" variant="navy" arrow className="w-full sm:w-auto">
                  Discover mKavs
                </Button>
                <Button to="/about/our-approach" variant="outline-dark" className="w-full sm:w-auto">
                  Our Approach
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. HIGH-LEVEL SERVICES — Interactive Editorial Index */}
      <section className="border-t border-[#D1D8DE] bg-white py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeader
            eyebrow="Capabilities"
            title="Seven pillars. One connected direction."
            description="Instead of dumping a wall of isolated buzzwords, we organize 100+ capabilities into seven disciplined teams that work together from day one."
            action={
              <Button to="/services" variant="outline-dark" arrow className="w-full sm:w-auto">
                All Services
              </Button>
            }
          />

          <div className="mt-10 divide-y divide-[#D1D8DE] border-y border-[#D1D8DE] sm:mt-14">
            {SERVICE_PILLARS.map((pillar) => {
              const isOpen = openPillar === pillar.id;
              return (
                <div key={pillar.id} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenPillar(isOpen ? '' : pillar.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer sm:gap-6 sm:py-7"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-10">
                      <span
                        className={`font-mono text-[12px] font-medium tabular-nums transition-colors ${isOpen ? 'text-[#D90D29]' : 'text-[#6F758E]'
                          }`}
                      >
                        {pillar.index}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-[25px] font-extrabold leading-none transition-colors sm:text-[36px] lg:text-[40px] ${isOpen ? 'text-[#D90D29]' : 'text-[#11122E] group-hover:text-[#D90D29]'
                            }`}
                        >
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 max-w-2xl text-[14px] text-[#50556D] sm:mt-2 sm:text-[15px]">{pillar.tagline}</p>
                      </div>
                    </div>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors sm:h-10 sm:w-10 ${isOpen
                        ? 'border-[#D90D29] bg-[#D90D29] text-white'
                        : 'border-[#D1D8DE] text-[#11122E] group-hover:border-[#11122E]'
                        }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 pb-9 pl-0 sm:pl-[68px] lg:grid-cols-12">
                          <div className="lg:col-span-5">
                            <p className="text-[15px] leading-[1.65] text-[#50556D]">
                              {pillar.description}
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                              {pillar.services.map((s) => (
                                <Link
                                  key={s.slug}
                                  to={`/services/${s.slug}`}
                                  className="group inline-flex items-center gap-1.5 border border-[#11122E]/20 px-4 py-2 text-[13px] font-semibold text-[#11122E] transition-colors hover:border-[#D90D29] hover:bg-[#D90D29] hover:text-white"
                                >
                                  <span>{s.name}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                              ))}
                            </div>
                          </div>

                          <div className="lg:col-span-4">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F758E]">
                              Key Capabilities
                            </span>
                            <ul className="mt-3 space-y-2 text-[14px] text-[#11122E]">
                              {pillar.capabilities.map((cap) => (
                                <li key={cap} className="flex items-center gap-2.5">
                                  <span className="h-1 w-1 bg-[#D90D29]" />
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="border-t border-[#D1D8DE] pt-4 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F758E]">
                              Business Outcomes
                            </span>
                            <ul className="mt-3 space-y-2 text-[14px] font-medium text-[#11122E]">
                              {pillar.outcomes.map((o) => (
                                <li key={o}>{o}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. FEATURED WORK — Real Cropped Project Mockups */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeader
            eyebrow="Selected Work"
            title="Real builds shipped across industries."
            description="E-commerce flagships, corporate portals, analytics dashboards, and creative platforms engineered by the mKavs team."
            action={
              <Button to="/work" variant="navy" arrow className="w-full sm:w-auto">
                View All {PROJECTS.length} Projects
              </Button>
            }
          />

          <div className="mt-10 grid gap-x-8 gap-y-10 sm:mt-14 sm:gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delay={(idx % 3) * 0.06}>
                <Link to={`/work/${project.slug}`} className="group block">
                  <div className="relative overflow-hidden bg-[#F3F5F8]">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 bg-[#11122E] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                      {project.category}
                    </span>
                    {project.liveUrl && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-[#D90D29] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                        <span className="h-1.5 w-1.5 bg-white" />
                        Live
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#D1D8DE] pb-4">
                    <h3 className="font-display text-[28px] font-bold leading-none text-[#11122E] transition-colors group-hover:text-[#D90D29]">
                      {project.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6F758E]">
                      {project.year}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D90D29]" />
                    </span>
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.55] text-[#50556D]">{project.summary}</p>
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D90D29] transition-colors hover:text-[#11122E]"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. HOW WE WORK — Authentic 7-Stage Studio Process */}
      <section className="border-y border-[#D1D8DE] bg-[#F8F9FB] py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeader
            eyebrow="How We Work"
            title="Discover → Strategize → Build → Launch → Scale"
            description="Seven clear stages adapted directly from our studio delivery playbook — no black boxes, no surprise handoffs."
          />

          <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12">
            {/* Step buttons */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-[#D1D8DE] lg:border-y lg:border-[#D1D8DE]">
              {PROCESS_STEPS.map((s, idx) => {
                const active = idx === activeStep;
                const isLastOdd = idx === PROCESS_STEPS.length - 1;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`flex items-center justify-between px-3 py-3 text-left transition-colors cursor-pointer sm:px-4 sm:py-3.5 lg:px-3 lg:py-4 ${isLastOdd ? 'col-span-2 sm:col-span-1' : ''} ${active
                      ? 'bg-[#11122E] text-white'
                      : 'bg-white text-[#11122E] hover:bg-[#F3F5F8] lg:bg-transparent'
                      }`}
                  >
                    <div className="flex items-baseline gap-2.5 sm:gap-3">
                      <span className={`font-mono text-[11px] ${active ? 'text-[#FB3450]' : 'text-[#6F758E]'}`}>
                        {s.step}
                      </span>
                      <span className="font-sans text-[13px] font-semibold sm:text-[14px]">{s.title}</span>
                    </div>
                    <span className={`hidden font-mono text-[10px] tracking-[0.14em] sm:inline ${active ? 'text-white/60' : 'text-[#6F758E]'}`}>
                      {s.phase}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Display */}
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between border border-[#D1D8DE] bg-white p-5 sm:p-8 lg:p-12">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-[#D90D29] px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-white sm:text-[11px] sm:tracking-[0.18em]">
                      {PROCESS_STEPS[activeStep].phase}
                    </span>
                    <span className="font-mono text-[11px] text-[#6F758E] sm:text-[12px]">
                      Step {PROCESS_STEPS[activeStep].step} / 07
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                    >
                      <h3 className="mt-6 font-display text-[32px] font-extrabold leading-[0.96] text-[#11122E] sm:mt-7 sm:text-[46px] lg:text-[52px]">
                        {PROCESS_STEPS[activeStep].title}
                      </h3>
                      <p className="mt-4 max-w-xl text-[15.5px] leading-[1.65] text-[#50556D] sm:mt-5 sm:text-[17px]">
                        {PROCESS_STEPS[activeStep].description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Progress bar + Prev/Next */}
                <div className="mt-10">
                  <div className="h-[2px] w-full bg-[#D1D8DE]">
                    <div
                      className="h-full bg-[#D90D29] transition-all duration-300"
                      style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
                    />
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveStep((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length)}
                      className="inline-flex items-center gap-2 border border-[#D1D8DE] px-4 py-2 text-[13px] font-semibold text-[#11122E] transition-colors hover:border-[#11122E] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length)}
                      className="inline-flex items-center gap-2 bg-[#11122E] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#D90D29] cursor-pointer"
                    >
                      <span>Next Stage</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. WHY MKAVS? + REAL STUDIO HIGHLIGHTS */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 sm:gap-14 lg:grid-cols-12">
            {/* Why mKavs */}
            <div className="lg:col-span-5">
              <Eyebrow tone="red" className="mb-4">
                Why mKavs?
              </Eyebrow>
              <h2 className="font-display text-[34px] font-extrabold leading-[0.96] text-[#11122E] sm:text-[48px] lg:text-[52px]">
                Built for long-term partners, not quick templates.
              </h2>
              <div className="mt-8 divide-y divide-[#D1D8DE] border-y border-[#D1D8DE]">
                {[
                  { title: 'Intentional Craft', desc: 'Zero copy-paste themes. Every grid, font, and animation earns its place.' },
                  { title: 'Multi-Disciplinary Team', desc: 'Strategy, brand, engineering, SEO, and automation under one roof.' },
                  { title: 'Flexible Communication', desc: 'WhatsApp, Discord, Teams, Google Meet, and Client Portal — we match how you work.' },
                  { title: 'Dedicated Post-Launch Care', desc: 'Updates, security patches, and growth iterations long after launch day.' },
                ].map((row, idx) => (
                  <div key={row.title} className="flex gap-5 py-5">
                    <span className="font-mono text-[11px] text-[#D90D29] pt-1">0{idx + 1}</span>
                    <div>
                      <h3 className="font-display text-[24px] font-bold leading-none text-[#11122E]">{row.title}</h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-[#50556D]">{row.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Studio Highlights Slider */}
            <div
              className="lg:col-span-7 lg:pl-6"
              onMouseEnter={() => setHighlightPaused(true)}
              onMouseLeave={() => setHighlightPaused(false)}
            >
              <div className="flex items-center justify-between border-b border-[#11122E] pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D90D29]">
                    New At mKavs • Highlights
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous highlight"
                    onClick={() => setHighlightIdx((i) => (i - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length)}
                    className="flex h-10 w-10 items-center justify-center border border-[#D1D8DE] hover:border-[#11122E] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next highlight"
                    onClick={() => setHighlightIdx((i) => (i + 1) % HIGHLIGHTS.length)}
                    className="flex h-10 w-10 items-center justify-center border border-[#D1D8DE] hover:border-[#11122E] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Photo container sits above the snow layer (z-30) and below the snow toggle (z-40) & navbar (z-50) */}
              <div className="relative z-[35] mt-6 overflow-hidden border border-[#D1D8DE] bg-[#11122E]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentHighlight.slug}
                    src={currentHighlight.image}
                    alt={currentHighlight.title}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.28 }}
                    className="aspect-[2.27/1] w-full object-cover object-center"
                  />
                </AnimatePresence>
              </div>

              <div className="mt-3 flex gap-2" role="tablist" aria-label="Highlight slides">
                {HIGHLIGHTS.map((h, idx) => {
                  const active = idx === highlightIdx;
                  return (
                    <button
                      key={h.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show highlight ${idx + 1}: ${h.title}`}
                      onClick={() => setHighlightIdx(idx)}
                      className="h-[3px] flex-1 overflow-hidden bg-[#D1D8DE] cursor-pointer"
                    >
                      {active && !highlightPaused ? (
                        <motion.span
                          key={`${h.slug}-playing`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: HIGHLIGHT_INTERVAL_MS / 1000, ease: 'linear' }}
                          className="block h-full origin-left bg-[#D90D29]"
                        />
                      ) : active ? (
                        <span className="block h-full bg-[#D90D29]" />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHighlight.slug}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.28 }}
                >
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[26px] font-extrabold leading-tight text-[#11122E] sm:text-[34px] lg:text-[38px]">
                      {currentHighlight.title}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6F758E] shrink-0">
                      {highlightIdx + 1} / {HIGHLIGHTS.length}
                    </span>
                  </div>
                  <p className="mt-3 max-w-2xl text-[16px] leading-[1.6] text-[#50556D]">
                    {currentHighlight.summary}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. TECHNOLOGY ECOSYSTEM */}
      <section className="border-t border-[#D1D8DE] bg-[#F8F9FB] py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow tone="red" className="mb-3">
                Technology Ecosystem
              </Eyebrow>
              <h2 className="font-display text-[34px] font-extrabold leading-[0.96] text-[#11122E] sm:text-[48px] lg:text-[52px]">
                Modern stack. Zero fragility.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {['All', ...TECH_STACK.map((s) => s.category)].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveStackCat(cat)}
                  className={`px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors cursor-pointer sm:px-3.5 sm:py-2 sm:text-[11px] ${activeStackCat === cat
                    ? 'bg-[#11122E] text-white'
                    : 'border border-[#D1D8DE] bg-white text-[#50556D] hover:border-[#11122E] hover:text-[#11122E]'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 divide-y divide-[#D1D8DE] border-y border-[#D1D8DE]">
            {visibleStack.map((group) => (
              <div key={group.category} className="grid gap-4 py-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-3">
                  <span className="font-display text-[24px] font-bold text-[#11122E]">
                    {group.category}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5 lg:col-span-9">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#D1D8DE] bg-white px-3.5 py-1.5 font-mono text-[12px] text-[#11122E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. CLIENT & ADVISORY VOICES */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <Container>
          <SectionHeader
            eyebrow="Voices"
            title="Built on trust and direct execution."
          />

          <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <Reveal
                key={item.author}
                className="flex flex-col justify-between border border-[#D1D8DE] bg-[#F8F9FB] p-6 sm:p-10"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D90D29]">
                    [{item.category}]
                  </span>
                  <blockquote className="mt-4 font-display text-[23px] font-bold leading-[1.15] text-[#11122E] sm:mt-5 sm:text-[28px] lg:text-[32px]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="mt-8 border-t border-[#D1D8DE] pt-4">
                  <p className="font-sans text-[15px] font-bold text-[#11122E]">{item.author}</p>
                  <p className="text-[13px] text-[#50556D]">{item.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 11. CLOSING CTA — Bold Techno Red Band */}
      <section className="relative overflow-hidden bg-[#D90D29] py-14 text-white sm:py-20 lg:py-24">
        <NorthStar className="pointer-events-none absolute top-6 left-6 h-5 w-5 text-[#D6B779]/75 sm:top-8 sm:left-12 sm:h-6 sm:w-6" />
        <NorthStar className="pointer-events-none absolute bottom-10 left-1/3 h-4 w-4 text-white/45" />
        <EditorialChristmasTree className="pointer-events-none absolute -left-14 bottom-0 h-[220px] w-auto opacity-20 sm:left-8 sm:h-[320px] sm:opacity-30 lg:h-[380px] lg:opacity-35" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-10 sm:w-1/3">
          <img
            src="/images/brand/wolf-white.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-contain object-right"
          />
        </div>
        <Container className="relative z-10">
          <div className="flex flex-col gap-7 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
                {BRAND.manifesto}
              </span>
              <h2 className="mt-3 font-display text-[36px] font-extrabold leading-[0.94] text-white sm:mt-4 sm:text-[62px] lg:text-[78px]">
                Have an idea? Let&apos;s build what comes next.
              </h2>
            </div>
            <div className="flex w-full flex-col gap-3 shrink-0 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
              <Button to="/contact" variant="navy" size="lg" arrow className="w-full sm:w-auto">
                Start a Project
              </Button>
              <Button href={BRAND.whatsappUrl} target="_blank" rel="noreferrer" variant="outline-light" size="lg" className="w-full sm:w-auto">
                WhatsApp Direct
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
