import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SERVICES_DETAIL, SOLUTIONS_LIST } from '../data/siteData';

// Exact Primary Navbar from Website content Phase 1 - Draft.pdf §4 & §5.1
const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', mega: 'services' },
  { label: 'Solutions', to: '/solutions', mega: 'solutions' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isDarkHeroRoute =
    location.pathname === '/' ||
    location.pathname === '/services' ||
    location.pathname.startsWith('/solutions') ||
    location.pathname.startsWith('/contact');

  const useDarkSurface = !scrolled && isDarkHeroRoute;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const headerClasses = useDarkSurface
    ? 'bg-[#0B0C20]/70 text-white border-b border-white/10 backdrop-blur-md'
    : 'bg-white/95 text-[#11122E] border-b border-[#D1D8DE]/80 backdrop-blur-md';

  const linkBase = 'relative inline-flex items-center gap-1 py-2 text-[14px] font-medium transition-colors';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${headerClasses}`}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="mx-auto flex h-[74px] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Approved mKavs Logo (Home Link) */}
        <Link to="/" className="shrink-0 py-1 focus:outline-none" aria-label="mKavs Global Tech Home">
          <BrandLogo variant={useDarkSurface ? 'dark' : 'light'} size="md" />
        </Link>

        {/* Desktop Nav — exact Sitemap sections */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) =>
            item.mega ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.mega)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `${linkBase} ${isActive
                      ? 'text-[#D90D29]'
                      : useDarkSurface
                        ? 'text-white/85 hover:text-white'
                        : 'text-[#11122E]/80 hover:text-[#11122E]'
                    }`
                  }
                >
                  {item.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${openMenu === item.mega ? 'rotate-180 text-[#D90D29]' : ''}`}
                  />
                </NavLink>
              </div>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `${linkBase} ${isActive
                    ? 'text-[#D90D29]'
                    : useDarkSurface
                      ? 'text-white/85 hover:text-white'
                      : 'text-[#11122E]/80 hover:text-[#11122E]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact/start-a-project"
            className="group inline-flex items-center gap-2 bg-[#D90D29] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#FB3450]"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className={`inline-flex h-10 w-10 items-center justify-center border lg:hidden ${useDarkSurface ? 'border-white/20 text-white' : 'border-[#D1D8DE] text-[#11122E]'
            }`}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Mega Menu — Services (exact 11) & Solutions (exact 8) */}
      <AnimatePresence>
        {openMenu === 'services' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden border-b border-[#D1D8DE] bg-white text-[#11122E] shadow-[0_24px_60px_rgba(17,18,46,0.14)] lg:block"
          >
            <div className="mx-auto grid max-w-[1360px] grid-cols-12 gap-8 px-12 py-10">
              <div className="col-span-3 flex flex-col justify-between border-r border-[#D1D8DE] pr-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D90D29]">
                    Services • 11 Capabilities
                  </span>
                  <h3 className="mt-3 font-display text-[30px] font-extrabold leading-[0.98] text-[#11122E]">
                    One partner. Multiple capabilities.
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.55] text-[#50556D]">
                    Every discipline from web engineering and AI automation to cloud, cybersecurity, and enterprise systems.
                  </p>
                </div>
                <Link
                  to="/services"
                  className="group mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#D90D29]"
                >
                  <span>Services Hub</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="col-span-9 grid grid-cols-3 gap-x-6 gap-y-3">
                {SERVICES_DETAIL.map((srv, idx) => (
                  <Link
                    key={srv.slug}
                    to={`/services/${srv.slug}`}
                    className="group flex items-baseline justify-between border-b border-[#D1D8DE]/70 py-2.5 transition-colors hover:border-[#D90D29]"
                  >
                    <span className="font-sans text-[14px] font-semibold text-[#11122E] group-hover:text-[#D90D29]">
                      {srv.name}
                    </span>
                    <span className="font-mono text-[11px] text-[#6F758E]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {openMenu === 'solutions' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden border-b border-[#D1D8DE] bg-white text-[#11122E] shadow-[0_24px_60px_rgba(17,18,46,0.14)] lg:block"
          >
            <div className="mx-auto grid max-w-[1360px] grid-cols-12 gap-8 px-12 py-10">
              <div className="col-span-3 flex flex-col justify-between border-r border-[#D1D8DE] pr-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D90D29]">
                    Solutions • 8 Tracks
                  </span>
                  <h3 className="mt-3 font-display text-[30px] font-extrabold leading-[0.98] text-[#11122E]">
                    Built around your growth stage.
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.55] text-[#50556D]">
                    Tailored execution blueprints for startups, small businesses, growing companies, and enterprises.
                  </p>
                </div>
                <Link
                  to="/solutions"
                  className="group mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#D90D29]"
                >
                  <span>Solutions Overview</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="col-span-9 grid grid-cols-2 gap-x-8 gap-y-3">
                {SOLUTIONS_LIST.map((sol) => (
                  <Link
                    key={sol.slug}
                    to={`/solutions/${sol.slug}`}
                    className="group flex items-baseline justify-between border-b border-[#D1D8DE]/70 py-2.5 transition-colors hover:border-[#D90D29]"
                  >
                    <span className="font-sans text-[14px] font-semibold text-[#11122E] group-hover:text-[#D90D29]">
                      {sol.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6F758E]">
                      {sol.stage}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer — exact Sitemap pages only */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[74px] z-40 flex flex-col justify-between overflow-y-auto bg-[#11122E] px-6 py-8 text-white lg:hidden"
          >
            <nav className="space-y-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/services' },
                { label: 'Solutions', to: '/solutions' },
                { label: 'Work', to: '/work' },
                { label: 'About', to: '/about' },
                { label: 'Leadership', to: '/about/leadership' },
                { label: 'Careers', to: '/careers' },
                { label: 'Insights', to: '/insights' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center justify-between border-b border-white/10 py-4 font-display text-[28px] font-bold tracking-tight text-white transition-colors hover:text-[#FB3450]"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-white/40" />
                </Link>
              ))}
            </nav>

            <div className="mt-8 space-y-3">
              <Link
                to="/contact/start-a-project"
                className="flex w-full items-center justify-center gap-2 bg-[#D90D29] px-6 py-4 text-[15px] font-semibold text-white"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                From Vision To Visibility
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
