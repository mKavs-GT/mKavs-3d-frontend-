import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Mail, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { EditorialChristmasTree, NorthStar } from './ChristmasOverlay';
import { BRAND } from '../data/siteData';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-[#0B0C20] text-white">
      <EditorialChristmasTree className="pointer-events-none absolute -right-12 bottom-0 h-[360px] w-auto opacity-18 lg:right-4 lg:h-[420px] lg:opacity-22" />
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 pt-20 pb-12 sm:px-8 lg:px-12">
        {/* Top Row: Brand Lockup + Newsletter */}
        <div className="grid gap-12 border-b border-white/12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="dark" size="lg" />
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-[1.6] text-[#D1D8DE]/80">
              Your scalable high-tech partner for business. Technology, design, growth, and business operations unified under one disciplined ecosystem.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FB3450]">
              {BRAND.tagline}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 border-t border-white/10 pt-4 text-[13px] text-[#D6B779]">
              <NorthStar className="h-3.5 w-3.5 shrink-0 text-[#D6B779]" />
              <span>Warm holiday wishes &amp; a bold 2027 from our team.</span>
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-16">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D1D8DE]/60">
              Quarterly Briefing
            </span>
            <h3 className="mt-2 font-display text-[32px] font-bold leading-tight text-white">
              Notes on engineering, brand systems, and scalable growth.
            </h3>
            {subscribed ? (
              <div className="mt-5 inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-3 text-[14px] text-white">
                <Check className="h-4 w-4 text-[#FB3450]" />
                <span>You&apos;re on the list. Expect concise updates — zero spam.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5 flex max-w-lg flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Email address"
                  className="flex-1 border border-white/20 bg-white/5 px-4 py-3 text-[14px] text-white placeholder:text-white/40 focus:border-[#D90D29] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#D90D29] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#FB3450] cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Sitemap-Only Directory Columns */}
        <div className="grid grid-cols-2 gap-10 border-b border-white/12 py-14 sm:grid-cols-3 lg:grid-cols-5">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">About</h4>
            <ul className="mt-5 space-y-3 text-[14px] text-[#D1D8DE]/85">
              <li><Link to="/about/company" className="hover:text-white transition-colors">Company</Link></li>
              <li><Link to="/about/leadership" className="hover:text-white transition-colors">Leadership</Link></li>
              <li><Link to="/about/our-approach" className="hover:text-white transition-colors">Our Approach</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">Services</h4>
            <ul className="mt-5 space-y-3 text-[14px] text-[#D1D8DE]/85">
              <li><Link to="/services/web-development" className="hover:text-white transition-colors">Web Development</Link></li>
              <li><Link to="/services/app-development" className="hover:text-white transition-colors">App Development</Link></li>
              <li><Link to="/services/ui-ux-design" className="hover:text-white transition-colors">UI/UX &amp; Product Design</Link></li>
              <li><Link to="/services/digital-marketing-seo" className="hover:text-white transition-colors">Digital Marketing &amp; SEO</Link></li>
              <li><Link to="/services/ai-solutions" className="hover:text-white transition-colors">AI Solutions</Link></li>
              <li><Link to="/services" className="text-[#FB3450] hover:text-white transition-colors">All 11 Services →</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">Solutions</h4>
            <ul className="mt-5 space-y-3 text-[14px] text-[#D1D8DE]/85">
              <li><Link to="/solutions/business-websites" className="hover:text-white transition-colors">Business Websites</Link></li>
              <li><Link to="/solutions/e-commerce" className="hover:text-white transition-colors">E-Commerce</Link></li>
              <li><Link to="/solutions/saas-mvp" className="hover:text-white transition-colors">SaaS &amp; MVP</Link></li>
              <li><Link to="/solutions/crm-erp" className="hover:text-white transition-colors">CRM / ERP</Link></li>
              <li><Link to="/solutions/enterprise-solutions" className="hover:text-white transition-colors">Enterprise Solutions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">Work &amp; Insights</h4>
            <ul className="mt-5 space-y-3 text-[14px] text-[#D1D8DE]/85">
              <li><Link to="/work/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link to="/work/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/insights/articles" className="hover:text-white transition-colors">Articles</Link></li>
              <li><Link to="/insights/technology" className="hover:text-white transition-colors">Technology</Link></li>
              <li><Link to="/insights/business" className="hover:text-white transition-colors">Business</Link></li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">Contact</h4>
            <ul className="mt-5 space-y-3 text-[14px] text-[#D1D8DE]/85">
              <li>
                <Link to="/contact/start-a-project" className="inline-flex items-center gap-1 font-semibold text-[#FB3450] hover:text-white transition-colors">
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link to="/contact/general-enquiry" className="hover:text-white transition-colors">
                  General Enquiry
                </Link>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="h-3.5 w-3.5 text-white/40" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
                  <Phone className="h-3.5 w-3.5 text-white/40" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>WhatsApp Direct</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/40" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[13px] text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p className="text-white/40">{BRAND.location}</p>
        </div>
      </div>
    </footer>
  );
}
