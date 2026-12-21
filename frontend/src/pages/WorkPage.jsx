import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, List, Search } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { Button, Container, Eyebrow } from '../components/UI';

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
    });
  }, [tab, category, query]);

  return (
    <div className="bg-white text-[#11122E]">
      {/* Header */}
      <section className="border-b border-[#D1D8DE] bg-[#F8F9FB] pt-[128px] pb-16 lg:pt-[148px] lg:pb-20">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Eyebrow tone="red" className="mb-4">
                Work • {tab === 'case-studies' ? 'Featured Case Studies' : `${PROJECTS.length} Projects`}
              </Eyebrow>
              <h1 className="font-display text-[52px] font-extrabold leading-[0.9] text-[#11122E] sm:text-[70px] lg:text-[84px]">
                {tab === 'case-studies' ? 'Case studies.' : 'Explore our shipped work.'}
              </h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-[1.6] text-[#50556D]">
                E-commerce platforms, company sites, dashboards, portals, and creative portfolios — built with precision and tailored to each brand.
              </p>
            </div>
            <Button to="/contact/start-a-project" variant="primary" size="lg" arrow>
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
                  className="w-full border border-[#D1D8DE] bg-white py-2 pr-3 pl-9 text-[13px] text-[#11122E] placeholder:text-[#6F758E] focus:border-[#D90D29] focus:outline-none"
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
      <section className="py-16 lg:py-24">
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
              {filtered.map((project, idx) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                >
                  <Link to={`/work/${project.slug}`} className="group block">
                    <div className="relative overflow-hidden bg-[#F3F5F8]">
                      <img
                        src={project.image}
                        alt={`${project.title} showcase`}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-3 left-3 bg-[#11122E] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                        {project.category}
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#D1D8DE] pb-3">
                      <h2 className="font-display text-[28px] font-bold leading-none text-[#11122E] group-hover:text-[#D90D29]">
                        {project.title}
                      </h2>
                      <ArrowUpRight className="h-4 w-4 text-[#6F758E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D90D29]" />
                    </div>
                    <p className="mt-2.5 text-[14px] leading-[1.55] text-[#50556D]">{project.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6F758E]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[#D1D8DE] border-y border-[#D1D8DE]">
              {filtered.map((project, idx) => (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="group grid items-center gap-5 py-6 transition-colors hover:bg-[#F8F9FB] lg:grid-cols-12 lg:px-4"
                >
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
                  <div className="flex items-center justify-between lg:col-span-2 lg:justify-end lg:gap-4">
                    <img src={project.image} alt="" className="h-12 w-20 object-cover" />
                    <ArrowUpRight className="h-4 w-4 text-[#6F758E] group-hover:text-[#D90D29]" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
