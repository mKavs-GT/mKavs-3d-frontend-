import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { Button, Container, Eyebrow } from '../components/UI';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PROJECTS[idx] : PROJECTS[0];
  const nextProject = PROJECTS[(idx >= 0 ? idx + 1 : 1) % PROJECTS.length];

  return (
    <div className="bg-white text-[#11122E]">
      {/* Hero */}
      <section className="border-b border-[#D1D8DE] bg-[#F8F9FB] pt-[124px] pb-14 lg:pt-[144px]">
        <Container>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#50556D] hover:text-[#D90D29]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Projects</span>
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow tone="red" className="mb-4">
                Case Study • {project.category} • {project.year}
              </Eyebrow>
              <h1 className="font-display text-[52px] font-extrabold leading-[0.88] text-[#11122E] sm:text-[72px] lg:text-[86px]">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[18px] leading-[1.6] text-[#50556D]">
                {project.summary}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-[#D1D8DE] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F758E]">Client</span>
                <p className="mt-1 text-[14px] font-semibold text-[#11122E]">{project.client}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F758E]">Industry</span>
                <p className="mt-1 text-[14px] font-semibold text-[#11122E]">{project.industry}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F758E]">Year</span>
                <p className="mt-1 font-mono text-[13px] font-semibold text-[#11122E]">{project.year}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F758E]">Discipline</span>
                <p className="mt-1 text-[13px] font-semibold text-[#D90D29]">{project.category}</p>
              </div>
            </div>
          </div>

          {/* Primary Showcase Image */}
          <div className="mt-12 overflow-hidden border border-[#D1D8DE] bg-white">
            <img
              src={project.image}
              alt={`${project.title} full showcase`}
              className="aspect-[16/9] max-h-[620px] w-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Structured Case Study Flow (Phase 1 Draft Section 9) */}
      <section className="py-20">
        <Container className="max-w-5xl">
          <div className="space-y-16 divide-y divide-[#D1D8DE]">
            {[
              { index: '01', label: 'The Challenge', text: project.challenge },
              { index: '02', label: 'Our Approach', text: project.approach },
              { index: '03', label: 'Design Direction', text: project.design },
              { index: '04', label: 'Engineering & Development', text: project.development },
            ].map((section) => (
              <div key={section.label} className="grid gap-6 pt-12 first:pt-0 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[11px] text-[#D90D29]">{section.index}</span>
                  <h2 className="mt-1 font-display text-[32px] font-extrabold leading-tight text-[#11122E]">
                    {section.label}
                  </h2>
                </div>
                <p className="text-[17px] leading-[1.7] text-[#50556D] lg:col-span-8">{section.text}</p>
              </div>
            ))}

            {/* Technology */}
            <div className="grid gap-6 pt-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-[11px] text-[#D90D29]">05</span>
                <h2 className="mt-1 font-display text-[32px] font-extrabold leading-tight text-[#11122E]">
                  Technology
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5 lg:col-span-8">
                {project.tech.map((t) => (
                  <span key={t} className="border border-[#D1D8DE] bg-[#F8F9FB] px-4 py-2 font-mono text-[12px] text-[#11122E]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Results & Impact */}
            <div className="grid gap-6 pt-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-[11px] text-[#D90D29]">06</span>
                <h2 className="mt-1 font-display text-[32px] font-extrabold leading-tight text-[#11122E]">
                  Results &amp; Impact
                </h2>
              </div>
              <div className="lg:col-span-8">
                <div className="grid gap-4 sm:grid-cols-3">
                  {project.results.map((r) => (
                    <div key={r.metric} className="border border-[#D1D8DE] bg-[#F8F9FB] p-5">
                      <p className="font-display text-[28px] font-extrabold leading-none text-[#D90D29]">
                        {r.metric}
                      </p>
                      <p className="mt-2 text-[13px] text-[#50556D]">{r.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-[17px] leading-[1.65] text-[#11122E]">{project.impact}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Next Project Bar */}
      <section className="bg-[#11122E] py-16 text-white">
        <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FB3450]">
              Next Case Study
            </span>
            <h2 className="mt-2 font-display text-[44px] font-extrabold leading-none sm:text-[58px]">
              {nextProject.title}
            </h2>
            <p className="mt-2 text-[15px] text-[#D1D8DE]/75">{nextProject.summary}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button to={`/work/${nextProject.slug}`} variant="primary" size="lg" arrow>
              View Next Project
            </Button>
            <Button to="/contact" variant="outline-light" size="lg">
              Build Something Similar
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
