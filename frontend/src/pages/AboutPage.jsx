import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, ExternalLink, Linkedin } from 'lucide-react';
import { BRAND, FOUNDER, HIGHLIGHTS, MENTOR, TEAM_MEMBERS } from '../data/siteData';
import { Button, Container, Eyebrow, Reveal } from '../components/UI';

const STORY_PILLARS = [
  {
    num: '01',
    title: 'Why We Started',
    text: 'We were done with forgettable templates. Brands deserve real personality, engineered speed, and technology that actually supports growth.',
  },
  {
    num: '02',
    title: 'What We Do',
    text: 'We unify strategy, brand identity, software engineering, AI automation, and digital growth so businesses scale with one cohesive partner.',
  },
  {
    num: '03',
    title: 'What Drives Us',
    text: 'Every client pushes us to raise the bar — building faster interfaces, sharper systems, and cleaner solutions than the project before.',
  },
  {
    num: '04',
    title: 'Where We’re Headed',
    text: 'Not chasing short-term trends. We are building a long-term technology ecosystem spanning digital products, automation, and enterprise systems.',
  },
];

const PERSONALITY = [
  { trait: 'Confident', detail: 'Capable without being arrogant.' },
  { trait: 'Modern', detail: 'Technologically current and forward-looking.' },
  { trait: 'Ambitious', detail: 'Focused on meaningful, compounding growth.' },
  { trait: 'Practical', detail: 'Real solutions over unnecessary complexity.' },
  { trait: 'Human', detail: 'Approachable, direct, and collaborative.' },
  { trait: 'Bold', detail: 'Willing to challenge tired agency defaults.' },
];

export default function AboutPage({ section = 'company' }) {
  useEffect(() => {
    if (section === 'leadership' || section === 'our-approach') {
      const el = document.getElementById(section);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
    }
  }, [section]);

  return (
    <div className="bg-white text-[#11122E]">
      {/* Hero */}
      <section className="border-b border-[#D1D8DE] bg-[#F8F9FB] pt-[102px] pb-14 sm:pt-[128px] sm:pb-20 lg:pt-[150px] lg:pb-24">
        <Container>
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow tone="red" className="mb-4">
                About mKavs Global Tech
              </Eyebrow>
              <h1 className="font-display text-[38px] font-extrabold leading-[0.94] text-[#11122E] sm:text-[64px] lg:text-[84px]">
                {BRAND.manifesto}
              </h1>
              <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.6] text-[#50556D] sm:mt-6 sm:text-[18px]">
                mKavs Global Tech is a scalable high-tech partner helping startups, emerging companies, and established organizations move from idea to digital presence, product, growth, and continuous improvement.
              </p>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-[#D1D8DE] lg:pl-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D90D29]">
                Our Goal
              </span>
              <p className="mt-2 font-display text-[26px] font-bold leading-[1.12] text-[#11122E]">
                Idea → Digital Presence → Product → Growth → Continuous Improvement.
              </p>
            </div>
          </div>

          {/* 4 Story Pillars */}
          <div className="mt-16 grid gap-px bg-[#D1D8DE] border border-[#D1D8DE] sm:grid-cols-2 lg:grid-cols-4">
            {STORY_PILLARS.map((item) => (
              <div key={item.num} className="bg-white p-7">
                <span className="font-mono text-[11px] text-[#D90D29]">{item.num}</span>
                <h2 className="mt-3 font-display text-[28px] font-extrabold leading-none text-[#11122E]">
                  {item.title}
                </h2>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#50556D]">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Vision & Mission Split */}
      <section className="bg-[#11122E] py-14 text-white sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 lg:divide-x lg:divide-white/15">
            <div className="lg:pr-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FB3450]">
                01 / Vision
              </span>
              <h2 className="mt-3 font-display text-[32px] font-extrabold leading-[1.04] text-white sm:mt-4 sm:text-[44px] lg:text-[48px]">
                Technology, creativity, and business thinking creating real-world value.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[#D1D8DE]/80 sm:mt-5 sm:text-[16px]">
                We combine deep technical craft with commercial judgment so every build solves an actual business problem — never technology for its own sake.
              </p>
            </div>
            <div className="border-t border-white/15 pt-10 lg:border-t-0 lg:pt-0 lg:pl-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FB3450]">
                02 / Mission
              </span>
              <h2 className="mt-3 font-display text-[32px] font-extrabold leading-[1.04] text-white sm:mt-4 sm:text-[44px] lg:text-[48px]">
                Not just who you call for a website — who you call to build, market, or scale.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.65] text-[#D1D8DE]/80">
                We want partners to approach mKavs at every stage of evolution, knowing one accountable multidisciplinary team understands their product, brand, and roadmap.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Founder Spotlight */}
      <section id="leadership" className="scroll-mt-[74px] py-14 sm:py-20 lg:py-28">
        <Container>
          <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="relative z-[35] lg:col-span-5">
              <div className="overflow-hidden border border-[#D1D8DE] bg-[#11122E]">
                <img
                  src={FOUNDER.photo}
                  alt={FOUNDER.name}
                  className="aspect-[4/4.5] w-full object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <Eyebrow tone="red" className="mb-3">
                {FOUNDER.role}
              </Eyebrow>
              <h2 className="font-display text-[38px] font-extrabold leading-[0.94] text-[#11122E] sm:text-[54px] lg:text-[62px]">
                {FOUNDER.name}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[#50556D] sm:mt-5 sm:text-[17px]">{FOUNDER.bio}</p>

              <blockquote className="mt-6 border-l-2 border-[#D90D29] pl-5 font-display text-[22px] font-semibold leading-[1.2] text-[#11122E] sm:mt-7 sm:pl-6 sm:text-[28px] lg:text-[30px]">
                &ldquo;{FOUNDER.quote}&rdquo;
              </blockquote>

              <div className="mt-8 space-y-3 border-t border-[#D1D8DE] pt-6">
                {FOUNDER.principles.map((p) => (
                  <div key={p.title} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#D90D29]" />
                    <p className="text-[15px] text-[#50556D]">
                      <strong className="font-semibold text-[#11122E]">{p.title}:</strong> {p.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Mentor Spotlight */}
      <section className="border-y border-[#D1D8DE] bg-[#F8F9FB] py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="order-2 lg:order-1 lg:col-span-7">
              <Eyebrow tone="red" className="mb-3">
                Our Mentor
              </Eyebrow>
              <h2 className="font-display text-[36px] font-extrabold leading-[0.94] text-[#11122E] sm:text-[50px] lg:text-[56px]">
                {MENTOR.name}
              </h2>
              <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.14em] text-[#24245E]">
                {MENTOR.role}
              </p>
              <p className="mt-5 text-[16px] leading-[1.65] text-[#50556D]">{MENTOR.bio}</p>
              <blockquote className="mt-6 border-l-2 border-[#11122E] pl-5 font-display text-[24px] font-semibold italic leading-[1.2] text-[#11122E]">
                &ldquo;{MENTOR.quote}&rdquo;
              </blockquote>
              <a
                href={MENTOR.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-[#11122E] hover:text-[#D90D29]"
              >
                <Linkedin className="h-4 w-4" />
                <span>Connect on LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Reveal>

            <Reveal delay={0.08} className="relative z-[35] order-1 lg:order-2 lg:col-span-5">
              <div className="overflow-hidden border border-[#D1D8DE] bg-white">
                <img
                  src={MENTOR.photo}
                  alt={MENTOR.name}
                  className="aspect-[4/4.4] w-full object-cover object-top"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Core Team Grid */}
      <section className="py-14 sm:py-20 lg:py-28">
        <Container>
          <div className="flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow tone="red" className="mb-3">
                The People Behind The Code
              </Eyebrow>
              <h2 className="font-display text-[36px] font-extrabold leading-[0.94] text-[#11122E] sm:text-[50px] lg:text-[58px]">
                Core Leadership &amp; Team.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-[1.6] text-[#50556D]">
              Engineers, designers, strategists, and operators working together as one disciplined unit — zero bloated layers between you and the builders.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-14 sm:gap-7 md:grid-cols-3 lg:grid-cols-5">
            {TEAM_MEMBERS.map((member, idx) => (
              <div key={member.name} className="group">
                <Reveal delay={idx * 0.05} className="relative z-[35]">
                  <div className="overflow-hidden bg-[#11122E]">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="aspect-[4/4.7] w-full object-cover object-top grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                  </div>
                </Reveal>
                <div className="mt-3 border-b border-[#D1D8DE] pb-3 sm:mt-4 sm:pb-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-[19px] font-extrabold leading-[1.05] text-[#11122E] sm:text-[23px]">
                      {member.name}
                    </h3>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="shrink-0 p-1 text-[#6F758E] hover:text-[#D90D29]"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </div>
                  <p className="mt-1 text-[12px] font-semibold text-[#D90D29] sm:text-[13px]">{member.role}</p>
                </div>
                <p className="mt-2 text-[12px] leading-[1.5] text-[#50556D] sm:mt-2.5 sm:text-[13px]">{member.bio}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Brand Personality & Our Approach */}
      <section id="our-approach" className="scroll-mt-[74px] border-t border-[#D1D8DE] bg-[#F8F9FB] py-20">
        <Container>
          <Eyebrow tone="red" className="mb-3">
            Our Approach &amp; Values
          </Eyebrow>
          <h2 className="font-display text-[40px] font-extrabold leading-none text-[#11122E] sm:text-[52px]">
            How we operate on every build.
          </h2>
          <div className="mt-12 grid gap-px bg-[#D1D8DE] border border-[#D1D8DE] sm:grid-cols-2 lg:grid-cols-3">
            {PERSONALITY.map((item) => (
              <div key={item.trait} className="bg-white p-7">
                <h3 className="font-display text-[30px] font-bold text-[#11122E]">{item.trait}</h3>
                <p className="mt-2 text-[15px] text-[#50556D]">{item.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Real Studio Highlights */}
      <section className="py-20 lg:py-24">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <Eyebrow tone="red" className="mb-3">
                Recent Milestones
              </Eyebrow>
              <h2 className="font-display text-[40px] font-extrabold leading-none text-[#11122E] sm:text-[52px]">
                Partnerships in motion.
              </h2>
            </div>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {HIGHLIGHTS.map((h) => (
              <div key={h.slug}>
                <div className="relative z-[35] overflow-hidden border border-[#D1D8DE] bg-[#11122E]">
                  <img
                    src={h.image}
                    alt={h.title}
                    className="aspect-[2.27/1] w-full object-cover object-center"
                  />
                </div>
                <h3 className="mt-4 font-display text-[26px] font-bold leading-tight text-[#11122E]">
                  {h.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#50556D]">{h.summary}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Project CTA */}
      <section className="bg-[#D90D29] py-14 text-white sm:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <h2 className="font-display text-[36px] font-extrabold leading-none sm:text-[48px] lg:text-[54px]">
            Want to build with us?
          </h2>
          <div className="flex w-full flex-wrap gap-4 sm:w-auto">
            <Button to="/contact/start-a-project" variant="navy" size="lg" arrow className="w-full sm:w-auto">
              Start a Project
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
