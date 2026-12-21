import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { INSIGHTS } from '../data/siteData';
import { Button, Container, Eyebrow } from '../components/UI';

export default function InsightDetailPage() {
  const { slug } = useParams();
  const article = INSIGHTS.find((a) => a.slug === slug) || INSIGHTS[0];
  const related = INSIGHTS.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-white text-[#11122E]">
      <section className="pt-[128px] pb-12 lg:pt-[148px]">
        <Container className="max-w-4xl">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#50556D] hover:text-[#D90D29]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Insights</span>
          </Link>

          <Eyebrow tone="red" className="mt-8 mb-4">
            {article.category} • {article.date} • {article.readTime}
          </Eyebrow>
          <h1 className="font-display text-[44px] font-extrabold leading-[0.95] text-[#11122E] sm:text-[62px]">
            {article.title}
          </h1>
          <p className="mt-5 text-[19px] leading-[1.55] text-[#50556D]">{article.summary}</p>

          <div className="mt-10 overflow-hidden bg-[#11122E]">
            <img
              src={article.image}
              alt={article.title}
              className="aspect-[16/9] w-full object-cover object-top"
            />
          </div>

          <article className="mt-12 space-y-6 text-[17px] leading-[1.75] text-[#11122E]/90">
            {article.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </article>

          <div className="mt-14 border-t border-[#D1D8DE] pt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[15px] text-[#50556D]">
              Have a project in this space? Let&apos;s talk directly with our senior team.
            </p>
            <Button to="/contact" variant="primary" arrow>
              Start a Project
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-t border-[#D1D8DE] bg-[#F8F9FB] py-16">
        <Container>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6F758E]">
            More From mKavs
          </span>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} to={`/insights/${r.slug}`} className="group block">
                <h3 className="font-display text-[24px] font-bold leading-tight text-[#11122E] group-hover:text-[#D90D29]">
                  {r.title}
                </h3>
                <p className="mt-2 text-[14px] text-[#50556D]">{r.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
