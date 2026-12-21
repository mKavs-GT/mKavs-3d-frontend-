import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICE_PILLARS } from '../data/siteData';
import { Button, Container, Eyebrow, Reveal } from '../components/UI';

export default function ServicesPage() {
  return (
    <div className="bg-white text-[#11122E]">
      {/* Dark Architectural Hero */}
      <section className="relative overflow-hidden bg-[#0B0C20] pt-[130px] pb-20 text-white lg:pt-[152px] lg:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" />
        <Container className="relative z-10">
          <Eyebrow tone="on-dark" className="mb-5">
            Services Architecture • 7 Core Pillars
          </Eyebrow>
          <h1 className="max-w-4xl font-display text-[52px] font-extrabold leading-[0.9] sm:text-[70px] lg:text-[84px]">
            One ecosystem covering build, brand, AI, and growth.
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-[1.6] text-[#D1D8DE]/85">
            Every technical capability is framed around a concrete business outcome — faster interfaces, cleaner operations, stronger search visibility, and durable architecture.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {SERVICE_PILLARS.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="border border-white/20 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-[#D90D29] hover:bg-[#D90D29] hover:text-white"
              >
                {p.index} {p.shortTitle}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* 7 Core Pillars Detailed Sections */}
      <section className="divide-y divide-[#D1D8DE]">
        {SERVICE_PILLARS.map((pillar, idx) => (
          <div
            key={pillar.id}
            id={pillar.id}
            className={`scroll-mt-[74px] py-20 lg:py-24 ${idx % 2 === 1 ? 'bg-[#F8F9FB]' : 'bg-white'}`}
          >
            <Container>
              <Reveal>
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-[#D90D29]">
                      Pillar {pillar.index}
                    </span>
                    <h2 className="mt-3 font-display text-[40px] font-extrabold leading-[0.95] text-[#11122E] sm:text-[50px]">
                      {pillar.title}
                    </h2>
                    <p className="mt-4 text-[17px] font-medium leading-[1.5] text-[#11122E]">
                      {pillar.tagline}
                    </p>
                    <p className="mt-4 text-[15px] leading-[1.65] text-[#50556D]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="grid gap-8 lg:col-span-7 lg:grid-cols-2 lg:pl-10">
                    <div>
                      <h3 className="border-b border-[#11122E] pb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#11122E]">
                        Capabilities Included
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-[15px] text-[#50556D]">
                        {pillar.capabilities.map((cap) => (
                          <li key={cap} className="flex items-center gap-2.5">
                            <span className="h-1.5 w-1.5 bg-[#D90D29]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between">
                      <div>
                        <h3 className="border-b border-[#11122E] pb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#11122E]">
                          Dedicated Service Pages
                        </h3>
                        <div className="mt-4 space-y-2">
                          {pillar.services.map((s) => (
                            <Link
                              key={s.slug}
                              to={`/services/${s.slug}`}
                              className="group flex items-center justify-between border border-[#D1D8DE] bg-white px-4 py-3 text-[14px] font-semibold text-[#11122E] transition-colors hover:border-[#D90D29] hover:text-[#D90D29]"
                            >
                              <span>{s.name}</span>
                              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 border-t border-[#D1D8DE] pt-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F758E]">
                          Target Outcome
                        </span>
                        <p className="mt-1.5 text-[14px] font-medium text-[#11122E]">
                          {pillar.outcomes.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          </div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#11122E] py-20 text-white">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-[42px] font-extrabold leading-none sm:text-[54px]">
              Not sure which capabilities fit best?
            </h2>
            <p className="mt-3 text-[16px] text-[#D1D8DE]/80">
              Tell us where your business is headed and we&apos;ll map the leanest stack to get there.
            </p>
          </div>
          <Button to="/contact" variant="primary" size="lg" arrow>
            Book a Consultation
          </Button>
        </Container>
      </section>
    </div>
  );
}
