import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, LayoutGrid, List, Search } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { Button, Container } from '../components/UI';

const formatDomain = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

const WORK_TABS = [
  { id: 'all', label: 'All Work', to: '/work' },
  { id: 'case-studies', label: 'Case Studies', to: '/work/case-studies' },
  { id: 'projects', label: 'Projects', to: '/work/projects' },
];

const CATEGORIES = ['All', 'E-Commerce', 'Company Sites', 'Portals & Dashboards', 'Portfolio Sites'];

export default function WorkPage({ defaultTab = 'all' }) {
  const [tab, setTab] = useState(defaultTab);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [view, setView] = useState('grid');

  useEffect(() => {
    setTab(defaultTab);
  }, [defaultTab]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const tabOk = tab === 'case-studies' ? p.featured : true;
      const catOk = category === 'All' || p.category === category;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return tabOk && catOk && qOk;
    }).sort((a, b) => Number(Boolean(b.liveUrl)) - Number(Boolean(a.liveUrl)));
  }, [tab, category, query]);

  return (
    <div className="bg-white text-[#11122E]">
      {/* Header */}
      <section className="border-b border-[#D1D8DE] bg-[#F8F9FB] pt-[102px] pb-12 sm:pt-[128px] sm:pb-16 lg:pt-[148px] lg:pb-20">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <h1 className="font-display text-[38px] font-extrabold leading-[0.94] text-[#11122E] sm:text-[64px] lg:text-[84px]">
              {tab === 'case-studies' ? 'Case studies.' : 'Explore our work.'}
            </h1>
            <Button to="/contact/start-a-project" variant="primary" size="lg" arrow className="w-full sm:w-auto">
              Start a Project
            </Button>
          </div>

          {/* Sitemap Sub-Nav (Case Studies vs Projects) */}
          <div className="mt-10 flex flex-wrap gap-2 border-b border-[#D1D8DE] pb-5">
            {WORK_TABS.map((t) => (
              <Link
                key={t.id}
                to={t.to}
                className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  tab === t.id
                    ? 'bg-[#D90D29] text-white'
                    : 'border border-[#D1D8DE] bg-white text-[#11122E] hover:border-[#11122E]'
                }`}
              >
                {t.label}
              </Link>
            ))}
          </div>

          {/* Filter Toolbar */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = cat === category;
                const count =
                  cat === 'All'
                    ? PROJECTS.filter((p) => (tab === 'case-studies' ? p.featured : true)).length
                    : PROJECTS.filter((p) => (tab === 'case-studies' ? p.featured : true) && p.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${active
                      ? 'bg-[#11122E] text-white'
                      : 'border border-[#D1D8DE] bg-white text-[#50556D] hover:border-[#11122E] hover:text-[#11122E]'
                      }`}
                  >
                    {cat} <span className={`ml-1 font-mono text-[11px] ${active ? 'text-[#FB3450]' : 'text-[#6F758E]'}`}>{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 sm:w-64 sm:flex-none">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6F758E]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects..."
                  aria-label="Search projects"
                  className="w-full border border-[#D1D8DE] bg-white py-2.5 pr-3 pl-9 text-[16px] text-[#11122E] placeholder:text-[#6F758E] focus:border-[#D90D29] focus:outline-none sm:py-2 sm:text-[13px]"
                />
              </div>

              <div className="inline-flex border border-[#D1D8DE] bg-white">
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  aria-label="Grid view"
                  className={`p-2 cursor-pointer ${view === 'grid' ? 'bg-[#11122E] text-white' : 'text-[#50556D] hover:text-[#11122E]'}`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  aria-label="Index view"
                  className={`p-2 cursor-pointer ${view === 'list' ? 'bg-[#11122E] text-white' : 'text-[#50556D] hover:text-[#11122E]'}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Portfolio Results */}
      <section className="py-12 sm:py-16 lg:py-24">
        <Container>
          {filtered.length === 0 ? (
            <div className="border border-[#D1D8DE] bg-[#F8F9FB] p-16 text-center">
              <p className="font-display text-[32px] font-bold text-[#11122E]">No matching projects found.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-4 text-[14px] font-semibold text-[#D90D29] underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : view === 'grid' ? (
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project, idx) => {
                const hasLive = Boolean(project.liveUrl);
                const canPreview = !hasLive && Boolean(project.image);
                const cardInner = (
                  <>
                    <div className="relative overflow-hidden bg-[#F3F5F8]">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} showcase`}
                          className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className={`flex aspect-[16/10] w-full flex-col justify-between bg-[#11122E] bg-arch-grid-dark p-6 text-white ${hasLive ? 'transition-colors duration-300 group-hover:bg-[#191B42]' : ''}`}>
                          <div className="flex items-center justify-end">
                            {hasLive && (
                              <ArrowUpRight className="h-5 w-5 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FB3450]" />
                            )}
                          </div>
                          <div>
                            <p className="font-display text-[36px] font-extrabold leading-none text-white">
                              {project.title}
                            </p>
                            {hasLive && (
                              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FB3450]">
                                {formatDomain(project.liveUrl)}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                      <span className="absolute top-3 left-3 bg-[#11122E] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                        {project.category}
                      </span>
                      {hasLive && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-[#D90D29] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                          <span className="h-1.5 w-1.5 bg-white" />
                          Live
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#D1D8DE] pb-3">
                      <h2 className="font-display text-[28px] font-bold leading-none text-[#11122E] group-hover:text-[#D90D29]">
                        {project.title}
                      </h2>
                      {(hasLive || canPreview) && (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6F758E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D90D29]" />
                      )}
                    </div>
                    <p className="mt-2.5 text-[14px] leading-[1.55] text-[#50556D]">{project.summary}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6F758E]">
                            {tag}
                          </span>
                        ))}
                      </div>
                      {hasLive ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#D90D29] transition-colors group-hover:text-[#11122E]">
                          <span>{formatDomain(project.liveUrl)}</span>
                          <ExternalLink className="h-3 w-3" />
                        </span>
                      ) : canPreview ? (
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#50556D] transition-colors group-hover:text-[#D90D29]">
                          Open Site
                        </span>
                      ) : null}
                    </div>
                  </>
                );

                return (
                  <motion.div
                    key={project.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                    className="flex flex-col"
                  >
                    {hasLive ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        {cardInner}
                      </a>
                    ) : canPreview ? (
                      <Link
                        to={`/preview/${project.slug}`}
                        className="group block"
                      >
                        {cardInner}
                      </Link>
                    ) : (
                      <div className="block">{cardInner}</div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="divide-y divide-[#D1D8DE] border-y border-[#D1D8DE]">
              {filtered.map((project, idx) => {
                const hasLive = Boolean(project.liveUrl);
                const canPreview = !hasLive && Boolean(project.image);
                const rowInner = (
                  <>
                    <div className="font-mono text-[12px] text-[#6F758E] lg:col-span-1">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="lg:col-span-3">
                      <h2 className="font-display text-[30px] font-bold leading-none text-[#11122E] group-hover:text-[#D90D29]">
                        {project.title}
                      </h2>
                    </div>
                    <div className="text-[14px] text-[#50556D] lg:col-span-4">{project.summary}</div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#50556D] lg:col-span-2">
                      {project.category}
                    </div>
                    <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:justify-end">
                      {hasLive ? (
                        <span className="inline-flex items-center gap-1.5 border border-[#D90D29] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#D90D29] transition-colors group-hover:bg-[#D90D29] group-hover:text-white">
                          <span>Visit Live</span>
                          <ExternalLink className="h-3 w-3" />
                        </span>
                      ) : canPreview ? (
                        <span className="inline-flex items-center gap-1.5 border border-[#11122E]/25 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#11122E] transition-colors group-hover:border-[#D90D29] group-hover:bg-[#D90D29] group-hover:text-white">
                          <span>Open Site</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      ) : null}
                    </div>
                  </>
                );

                return hasLive ? (
                  <a
                    key={project.slug}
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid items-center gap-4 py-6 transition-colors hover:bg-[#F8F9FB] lg:grid-cols-12 lg:gap-5 lg:px-4"
                  >
                    {rowInner}
                  </a>
                ) : canPreview ? (
                  <Link
                    key={project.slug}
                    to={`/preview/${project.slug}`}
                    className="group grid items-center gap-4 py-6 transition-colors hover:bg-[#F8F9FB] lg:grid-cols-12 lg:gap-5 lg:px-4"
                  >
                    {rowInner}
                  </Link>
                ) : (
                  <div
                    key={project.slug}
                    className="grid items-center gap-4 py-6 lg:grid-cols-12 lg:gap-5 lg:px-4"
                  >
                    {rowInner}
                  </div>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
