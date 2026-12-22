import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Minus, Plus } from 'lucide-react';
import { PROJECTS, SERVICES_DETAIL } from '../data/siteData';
import { Button, Container, Eyebrow } from '../components/UI';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES_DETAIL.find((s) => s.slug === slug) || SERVICES_DETAIL[0];
  const [openFaq, setOpenFaq] = useState(0);

  const relevantProjects = PROJECTS.filter((p) => service.projectSlugs.includes(p.slug));
  const otherServices = SERVICES_DETAIL.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <div className="bg-white text-[#11122E]">
      {/* Hero */}
      <section className="border-b border-[#D1D8DE] bg-[#F8F9FB] pt-[102px] pb-12 sm:pt-[124px] sm:pb-16 lg:pt-[144px] lg:pb-24">
        <Container>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#50556D] hover:text-[#D90D29]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow tone="red" className="mb-4">
                {service.eyebrow}
              </Eyebrow>
              <h1 className="font-display text-[38px] font-extrabold leading-[0.94] text-[#11122E] sm:text-[58px] lg:text-[76px]">
                {service.name}
              </h1>
              <p className="mt-4 font-display text-[22px] font-semibold leading-[1.15] text-[#24245E] sm:mt-5 sm:text-[28px] lg:text-[32px]">
                {service.heroHeadline}
              </p>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.65] text-[#50556D] sm:text-[16px]">
                {service.heroCopy}
              </p>
            </div>
            <div className="flex w-full flex-wrap gap-3 sm:w-auto lg:col-span-4 lg:justify-end">
              <Button to="/contact" variant="primary" size="lg" arrow className="w-full sm:w-auto">
                Start This Project
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* What it is & Problems it solves */}
      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D90D29]">
                What It Is
              </span>
              <h2 className="mt-3 font-display text-[36px] font-extrabold leading-[0.98] text-[#11122E]">
                Engineered around measurable business impact.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.65] text-[#50556D]">{service.whatItIs}</p>
            </div>

            <div className="lg:col-span-7 lg:pl-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6F758E]">
                Problems It Solves
              </span>
              <div className="mt-4 divide-y divide-[#D1D8DE] border-y border-[#D1D8DE]">
                {service.problemsSolved.map((problem, i) => (
                  <div key={problem} className="flex gap-4 py-4">
                    <span className="font-mono text-[11px] text-[#D90D29] pt-1">0{i + 1}</span>
                    <p className="text-[15px] leading-[1.55] text-[#11122E]">{problem}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* What mKavs Provides + Technologies */}
      <section className="bg-[#11122E] py-20 text-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow tone="on-dark" className="mb-4">
                What mKavs Provides
              </Eyebrow>
              <h2 className="font-display text-[40px] font-extrabold leading-none sm:text-[48px]">
                Core deliverables included.
              </h2>
              <ul className="mt-8 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 border border-white/12 bg-white/[0.03] px-5 py-4">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FB3450]" />
                    <span className="text-[15px] text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 lg:pl-6">
              <Eyebrow tone="on-dark" className="mb-4">
                Technologies &amp; Tools
              </Eyebrow>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {service.technologies.map((tech) => (
                  <span key={tech} className="border border-white/20 px-4 py-2 font-mono text-[12px] text-white">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-12 border-t border-white/15 pt-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FB3450]">
                  Execution Sequence
                </span>
                <ol className="mt-4 space-y-3">
                  {service.process.map((step, i) => (
                    <li key={step} className="flex items-center gap-3 text-[15px]">
                      <span className="font-mono text-[11px] text-white/40">0{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Relevant Projects */}
      {relevantProjects.length > 0 && (
        <section className="py-20">
          <Container>
            <div className="flex items-end justify-between gap-4">
              <div>
                <Eyebrow tone="red" className="mb-3">
                  Relevant Work
                </Eyebrow>
                <h2 className="font-display text-[38px] font-extrabold leading-none text-[#11122E] sm:text-[48px]">
                  Projects powered by this discipline.
                </h2>
              </div>
              <Link to="/work" className="hidden items-center gap-1.5 text-[14px] font-semibold text-[#D90D29] sm:inline-flex">
                <span>All Work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relevantProjects.slice(0, 3).map((p) => (
                <Link key={p.slug} to={`/work/${p.slug}`} className="group block">
                  <div className="overflow-hidden bg-[#F3F5F8]">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between border-b border-[#D1D8DE] pb-3">
                    <h3 className="font-display text-[26px] font-bold text-[#11122E] group-hover:text-[#D90D29]">
                      {p.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-[#6F758E] group-hover:text-[#D90D29]" />
                  </div>
                  <p className="mt-2 text-[14px] text-[#50556D]">{p.summary}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* FAQs */}
      <section className="border-t border-[#D1D8DE] bg-[#F8F9FB] py-20">
        <Container className="max-w-4xl">
          <Eyebrow tone="red" className="mb-3">
            FAQs
          </Eyebrow>
          <h2 className="font-display text-[38px] font-extrabold leading-none text-[#11122E]">
            Common questions about {service.name}.
          </h2>
          <div className="mt-8 divide-y divide-[#D1D8DE] border-y border-[#D1D8DE]">
            {service.faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="font-sans text-[16px] font-semibold text-[#11122E]">{faq.q}</span>
                    {open ? <Minus className="h-4 w-4 shrink-0 text-[#D90D29]" /> : <Plus className="h-4 w-4 shrink-0 text-[#6F758E]" />}
                  </button>
                  {open && <p className="pb-5 text-[15px] leading-[1.6] text-[#50556D]">{faq.a}</p>}
                </div>
              );
            })}
          </div>

          <div className="mt-14">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6F758E]">
              Explore Related Services
            </span>
            <div className="mt-4 flex flex-wrap gap-3">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="border border-[#D1D8DE] bg-white px-4 py-2 text-[13px] font-semibold text-[#11122E] hover:border-[#D90D29] hover:text-[#D90D29]"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-[#D90D29] py-14 text-white sm:py-16">
        <Container className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <h2 className="font-display text-[34px] font-extrabold leading-none sm:text-[44px] lg:text-[50px]">
            Ready to scope {service.name}?
          </h2>
          <Button to="/contact" variant="navy" size="lg" arrow className="w-full sm:w-auto">
            Start a Project
          </Button>
        </Container>
      </section>
    </div>
  );
}
