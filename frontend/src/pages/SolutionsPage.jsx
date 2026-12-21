import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PROJECTS, SOLUTIONS_LIST, SOLUTION_STAGES } from '../data/siteData';
import { Button, Container, Eyebrow } from '../components/UI';

export default function SolutionsPage() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();

  const initialStage = params.get('stage') || SOLUTION_STAGES[0].id;
  const [activeStageId, setActiveStageId] = useState(
    SOLUTION_STAGES.some((s) => s.id === initialStage) ? initialStage : SOLUTION_STAGES[0].id
  );
  const [activeSolSlug, setActiveSolSlug] = useState(
    slug && SOLUTIONS_LIST.some((s) => s.slug === slug) ? slug : SOLUTIONS_LIST[0].slug
  );

  useEffect(() => {
    if (slug && SOLUTIONS_LIST.some((s) => s.slug === slug)) {
      setActiveSolSlug(slug);
    }
  }, [slug]);

  const activeSolution = SOLUTIONS_LIST.find((s) => s.slug === activeSolSlug) || SOLUTIONS_LIST[0];
  const activeStage = SOLUTION_STAGES.find((s) => s.id === activeStageId) || SOLUTION_STAGES[0];
  const relatedProjects = PROJECTS.filter((p) => activeSolution.projectSlugs.includes(p.slug));

  const selectStage = (id) => {
    setActiveStageId(id);
    setParams({ stage: id }, { replace: true });
  };

  return (
    <div className="bg-white text-[#11122E]">
      {/* Dark Hero */}
      <section className="relative overflow-hidden bg-[#0B0C20] pt-[130px] pb-20 text-white lg:pt-[152px] lg:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" />
        <Container className="relative z-10">
          <Eyebrow tone="on-dark" className="mb-5">
            Solutions Architecture • 8 Tracks
          </Eyebrow>
          <h1 className="max-w-4xl font-display text-[52px] font-extrabold leading-[0.9] sm:text-[70px] lg:text-[84px]">
            Built around concrete business needs.
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-[1.6] text-[#D1D8DE]/85">
            Select a solution track below to inspect deliverables, recommended services, and matching shipped work — or compare roadmaps by company stage.
          </p>

          {/* Exact 8 Sitemap Solutions Tabs */}
          <div className="mt-12 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS_LIST.map((sol) => {
              const active = sol.slug === activeSolSlug;
              return (
                <Link
                  key={sol.slug}
                  to={`/solutions/${sol.slug}`}
                  onClick={() => setActiveSolSlug(sol.slug)}
                  className={`block p-5 text-left transition-colors ${active ? 'bg-[#D90D29] text-white' : 'bg-[#11122E] text-white/85 hover:bg-[#24245E]'
                    }`}
                >
                  <span className={`font-mono text-[11px] ${active ? 'text-white/80' : 'text-[#FB3450]'}`}>
                    {sol.index}
                  </span>
                  <h2 className="mt-2 font-display text-[26px] font-bold leading-none">{sol.name}</h2>
                  <p className={`mt-1.5 text-[12px] ${active ? 'text-white/85' : 'text-white/50'}`}>
                    {sol.stage}
                  </p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Active Solution Detail */}
      <section className="py-20 lg:py-24">
        <Container>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolution.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid gap-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <Eyebrow tone="red" className="mb-4">
                  Solution {activeSolution.index} • {activeSolution.stage}
                </Eyebrow>
                <h2 className="font-display text-[44px] font-extrabold leading-[0.94] text-[#11122E] sm:text-[56px]">
                  {activeSolution.name}
                </h2>
                <p className="mt-4 font-display text-[26px] font-bold leading-[1.15] text-[#24245E]">
                  {activeSolution.headline}
                </p>
                <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-[#50556D]">
                  {activeSolution.summary}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to="/contact/start-a-project" variant="primary" size="lg" arrow>
                    Start This Solution
                  </Button>
                  <Button to={`/services/${activeSolution.serviceSlug}`} variant="outline-dark" size="lg">
                    Related Service
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-6">
                <div className="border border-[#D1D8DE] bg-[#F8F9FB] p-8">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D90D29]">
                    What&apos;s Included
                  </span>
                  <ul className="mt-5 space-y-3">
                    {activeSolution.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-3 border border-[#D1D8DE] bg-white px-4 py-3.5 text-[15px] font-medium text-[#11122E]">
                        <Check className="h-4 w-4 shrink-0 text-[#D90D29]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {relatedProjects.length > 0 && (
                  <div className="mt-8">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6F758E]">
                      Related Shipped Work
                    </span>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {relatedProjects.slice(0, 2).map((p) => (
                        <Link
                          key={p.slug}
                          to={`/work/${p.slug}`}
                          className="group flex items-center gap-3 border border-[#D1D8DE] bg-white p-2.5 transition-colors hover:border-[#D90D29]"
                        >
                          <img src={p.image} alt={p.title} className="h-14 w-20 shrink-0 object-cover" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-display text-[20px] font-bold leading-none text-[#11122E] group-hover:text-[#D90D29]">
                              {p.title}
                            </p>
                            <p className="mt-1 truncate text-[12px] text-[#6F758E]">{p.category}</p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6F758E]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      {/* Growth Stage Roadmap Matrix */}
      <section className="border-t border-[#D1D8DE] bg-[#F8F9FB] py-20 lg:py-24">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow tone="red" className="mb-3">
                By Growth Stage
              </Eyebrow>
              <h2 className="font-display text-[40px] font-extrabold leading-none text-[#11122E] sm:text-[52px]">
                Recommended execution sequence.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {SOLUTION_STAGES.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => selectStage(stage.id)}
                  className={`px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${stage.id === activeStageId
                    ? 'bg-[#11122E] text-white'
                    : 'border border-[#D1D8DE] bg-white text-[#50556D] hover:border-[#11122E]'
                    }`}
                >
                  {stage.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 border border-[#D1D8DE] bg-white p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#D1D8DE] pb-5">
              <div>
                <h3 className="font-display text-[34px] font-extrabold leading-none text-[#11122E]">
                  {activeStage.name}
                </h3>
                <p className="mt-2 text-[15px] text-[#50556D]">{activeStage.summary}</p>
              </div>
              <span className="font-mono text-[12px] font-semibold text-[#D90D29]">
                {activeStage.timeline}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {activeStage.pipeline.map((step, i) => (
                <div key={step} className="inline-flex items-center gap-3">
                  <span className="border border-[#11122E] bg-[#11122E] px-4 py-2 font-mono text-[12px] text-white">
                    0{i + 1} · {step}
                  </span>
                  {i < activeStage.pipeline.length - 1 && <ArrowRight className="h-4 w-4 text-[#D90D29]" />}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
