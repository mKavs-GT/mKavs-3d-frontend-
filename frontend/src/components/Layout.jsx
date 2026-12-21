import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ChristmasOverlay } from './ChristmasOverlay';
import { BRAND } from '../data/siteData';

export function Layout({ children }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#11122E]">
      <Navbar />
      <ChristmasOverlay />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Minimal, architectural WhatsApp quick action (no cheesy cartoon bubble!) */}
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with mKavs on WhatsApp"
        className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 border border-[#11122E]/15 bg-[#11122E] px-4 py-3 text-[12px] font-semibold text-white shadow-[0_12px_32px_rgba(17,18,46,0.28)] transition-all duration-200 hover:border-[#D90D29] hover:bg-[#D90D29]"
      >
        <MessageSquare className="h-4 w-4 text-[#FB3450] transition-colors group-hover:text-white" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
