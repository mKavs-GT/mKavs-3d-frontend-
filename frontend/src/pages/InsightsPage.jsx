import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { INSIGHTS } from '../data/siteData';
import { Container, Eyebrow } from '../components/UI';

// Exact 4 Sitemap categories under INSIGHTS
const INSIGHT_TABS = [
  { id: 'All', label: 'All', to: '/insights' },
  { id: 'Articles', label: 'Articles', to: '/insights/articles' },
  { id: 'Technology', label: 'Technology', to: '/insights/technology' },
  { id: 'Business', label: 'Business', to: '/insights/business' },
  { id: 'Case Studies', label: 'Case Studies', to: '/insights/case-studies' },
];

export default function InsightsPage({ defaultCategory = 'All' }) {
  const [cat, setCat] = useState(defaultCategory);

  useEffect(() => {
    setCat(defaultCategory);
  }, [defaultCategory]);

  const filtered = cat === 'All' ? INSIGHTS : INSIGHTS.filter((a) => a.category === cat);
  const [lead, ...rest] = filtered;

  return (
    <div className="bg-white text-[#11122E]">
      <section className="border-b border-[#D1D8DE] bg-[#F8F9FB] pt-[128px] pb-16 lg:pt-[148px]">
        <Container>
          <Eyebrow tone="red" className="mb-4">
            Insights {cat !== 'All' ? `• ${cat}` : ''}
          </Eyebrow>
          <h1 className="max-w-4xl font-display text-[52px] font-extrabold leading-[0.9] text-[#11122E] sm:text-[70px] lg:text-[84px]">
            Notes on craft, systems, and company milestones.
          </h1>
          <div className="mt-10 flex flex-wrap gap-2">
            {INSIGHT_TABS.map((t) => (
              <Link
                key={t.id}
                to={t.to}
                onClick={() => setCat(t.id)}
                className={`px-4 py-2 text-[13px] font-semibold transition-colors ${cat === t.id
                  ? 'bg-[#11122E] text-white'
                  : 'border border-[#D1D8DE] bg-white text-[#50556D] hover:border-[#11122E] hover:text-[#11122E]'
                  }`}
              >
                {t.label}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          {lead && (
            <Link
              to={`/insights/${lead.slug}`}
              className="group mb-16 grid gap-8 border-b border-[#D1D8DE] pb-16 lg:grid-cols-12 lg:items-center"
            >
              <div className="overflow-hidden bg-[#11122E] lg:col-span-7">
                <img
                  src={lead.image}
                  alt={lead.title}
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="lg:col-span-5 lg:pl-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D90D29]">
                  {lead.category} • {lead.date}
                </span>
                <h2 className="mt-4 font-display text-[38px] font-extrabold leading-[0.98] text-[#11122E] group-hover:text-[#D90D29] sm:text-[46px]">
                  {lead.title}
                </h2>
                <p className="mt-4 text-[16px] leading-[1.6] text-[#50556D]">{lead.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#11122E] group-hover:text-[#D90D29]">
                  Read Article ({lead.readTime})
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          )}

          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <Link key={item.slug} to={`/insights/${item.slug}`} className="group block">
                <div className="overflow-hidden bg-[#11122E]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F758E]">
                  <span className="text-[#D90D29]">{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-2 font-display text-[26px] font-bold leading-tight text-[#11122E] group-hover:text-[#D90D29]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#50556D]">{item.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
