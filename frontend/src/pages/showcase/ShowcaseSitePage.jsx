import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { JeriSite, SerchSite, SlickSite, WaypointSite } from './SitesGroupA';
import { KreatorSite, KristySite, LatencySite, PritamSite } from './SitesGroupB';

const SHOWCASE_SITES = {
  'slick-art-tools': SlickSite,
  'jeri-corporate': JeriSite,
  'waypoint-logistics': WaypointSite,
  serch: SerchSite,
  'kreator-studios': KreatorSite,
  latency: LatencySite,
  pritam: PritamSite,
  'kristy-tarot': KristySite,
};

export default function ShowcaseSitePage() {
  const { slug } = useParams();
  const SiteComponent = slug ? SHOWCASE_SITES[slug] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!SiteComponent) {
    return <Navigate to="/work" replace />;
  }

  return (
    <div className="relative min-h-screen">
      <SiteComponent />

      <Link
        to="/work"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-[999] inline-flex items-center gap-2 border border-white/20 bg-[#11122E]/92 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md transition-colors hover:border-[#D90D29] hover:bg-[#D90D29]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Work</span>
      </Link>
    </div>
  );
}
