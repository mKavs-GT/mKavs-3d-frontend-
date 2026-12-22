import { useState } from 'react';
import { ArrowRight, Play, Sparkles, Trophy, Zap } from 'lucide-react';

// 5. Kreator Studios — matte black gallery video production studio
export function KreatorSite() {
  const reels = [
    { id: 'r1', title: 'Midnight Launch Film', cat: 'Commercial', duration: '01:24' },
    { id: 'r2', title: 'Studio Session — Live Cut', cat: 'Music Video', duration: '03:12' },
    { id: 'r3', title: 'Runner 04 Brand Anthem', cat: 'Commercial', duration: '00:58' },
    { id: 'r4', title: 'Founder Story Documentary', cat: 'Brand Film', duration: '04:05' },
  ];
  const [cat, setCat] = useState('All');
  const [playing, setPlaying] = useState(null);

  return (
    <div className="min-h-screen bg-[#070707] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070707]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.26em]">Kreator Studios</div>
          <nav className="hidden gap-7 text-[11px] uppercase tracking-[0.16em] text-white/60 sm:flex">
            <a href="#reels" className="hover:text-white">Reels</a>
            <a href="#services" className="hover:text-white">Capabilities</a>
          </nav>
          <a href="#book" className="border border-white/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-white hover:text-black">
            Book Shoot
          </a>
        </div>
      </header>

      {/* Hero matching the stark split studio layout */}
      <section className="border-b border-white/10 py-14 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-8 lg:grid-cols-12">
          <div className="overflow-hidden border border-white/15 bg-zinc-900 lg:col-span-4">
            <img src="/images/projects/kreator-studios.jpg" alt="Studio camera setup" className="aspect-[4/3] w-full object-cover opacity-85" />
          </div>
          <div className="text-center lg:col-span-4">
            <h1 className="font-display text-4xl font-black uppercase leading-[0.95] sm:text-5xl">
              We make videos that turn heads
            </h1>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-white/50">
              Directing · Editing · Color Grading
            </p>
          </div>
          <div className="overflow-hidden border border-white/15 bg-zinc-900 lg:col-span-4">
            <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-zinc-800 via-zinc-900 to-black">
              <Play className="h-12 w-12 text-white/70" />
            </div>
          </div>
        </div>

        <div className="mt-12 overflow-hidden border-y border-white/10 py-3 font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
          <div className="flex justify-around gap-6 whitespace-nowrap px-4">
            <span>Commercials</span><span>•</span><span>Music Videos</span><span>•</span><span>Post-Production</span><span>•</span><span>Motion Graphics</span><span>•</span><span>Sound Design</span>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-8">
          <p className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            A creative video production studio
          </p>
        </div>
      </section>

      {/* Reels */}
      <section id="reels" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-extrabold uppercase">Selected Reels</h2>
          <div className="flex flex-wrap gap-2">
            {['All', 'Commercial', 'Music Video', 'Brand Film'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] cursor-pointer ${
                  cat === c ? 'border-white bg-white text-black' : 'border-white/20 text-white/70 hover:border-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {reels
            .filter((r) => cat === 'All' || r.cat === cat)
            .map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setPlaying(reel)}
                className="group flex flex-col border border-white/15 bg-zinc-950 text-left transition-colors hover:border-white/60 cursor-pointer"
              >
                <div className="relative flex aspect-video w-full items-center justify-center bg-gradient-to-br from-zinc-900 to-black">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 text-white" />
                  </span>
                  <span className="absolute right-3 bottom-3 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-white/80">
                    {reel.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">{reel.cat}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold">{reel.title}</h3>
                  </div>
                  <ArrowRight className="h-4 w-4 text-white/40 group-hover:text-white" />
                </div>
              </button>
            ))}
        </div>

        {playing && (
          <div className="mt-6 flex items-center justify-between border border-white/30 bg-zinc-900 px-5 py-4">
            <span className="font-mono text-xs uppercase tracking-[0.12em]">
              Now previewing: <strong>{playing.title}</strong> ({playing.duration})
            </span>
            <button type="button" onClick={() => setPlaying(null)} className="text-xs underline cursor-pointer">Close</button>
          </div>
        )}
      </section>

      <section id="services" className="border-t border-white/10 py-14">
        <div id="book" className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-8">
          <h2 className="font-display text-3xl font-extrabold uppercase sm:text-4xl">Got footage or a script?</h2>
          <span className="border border-white bg-white px-7 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-black">
            Start a Commission
          </span>
        </div>
      </section>
    </div>
  );
}

// 6. LATENCY ZERO — competitive gaming & zero-lag experience (#07080D + #00D4E5 cyan)
export function LatencySite() {
  const regions = [
    { id: 'IN', label: 'India', ping: '8 ms', servers: 'Mumbai · Bengaluru' },
    { id: 'EU', label: 'Europe', ping: '14 ms', servers: 'Frankfurt · London' },
    { id: 'NA', label: 'North America', ping: '19 ms', servers: 'Dallas · Virginia' },
    { id: 'APAC', label: 'APAC', ping: '11 ms', servers: 'Singapore · Tokyo' },
  ];
  const [region, setRegion] = useState('IN');
  const [joined, setJoined] = useState(false);
  const currentRegion = regions.find((r) => r.id === region);

  return (
    <div className="min-h-screen bg-[#07080D] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080D]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em]">
            <Zap className="h-4 w-4 text-[#00D4E5]" />
            <span>Latency Zero</span>
          </div>
          <nav className="hidden gap-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60 sm:flex">
            <a href="#regions" className="hover:text-white">Ping</a>
            <a href="#arena" className="hover:text-white">Arena</a>
          </nav>
          <button
            type="button"
            onClick={() => setJoined(true)}
            className="rounded bg-[#00D4E5] px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.12em] text-[#07080D] hover:bg-[#33e2f0] cursor-pointer"
          >
            {joined ? 'In Queue' : 'Join Now'}
          </button>
        </div>
      </header>

      <section className="relative overflow-hidden py-24 sm:py-32">
        <img src="/images/projects/latency.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-8">
          <h1 className="font-display text-5xl font-black uppercase tracking-[0.06em] sm:text-8xl">
            Latency Zero
          </h1>
          <button
            type="button"
            onClick={() => setJoined(true)}
            className="mt-7 rounded-full bg-white px-8 py-3.5 text-xs font-black uppercase tracking-[0.14em] text-[#07080D] hover:bg-[#00D4E5] cursor-pointer"
          >
            {joined ? 'Queue Active — Ready!' : 'Join Now'}
          </button>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">Built to dominate</p>

          <div className="mx-auto mt-14 grid max-w-xl grid-cols-3 gap-4 rounded-2xl border border-white/15 bg-black/65 p-5 backdrop-blur-md">
            <div>
              <p className="font-mono text-lg font-bold text-[#00D4E5] sm:text-xl">248,590</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-white/50">Players</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#00D4E5] sm:text-xl">1,240</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-white/50">Matches</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#00D4E5] sm:text-xl">99.9%</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-white/50">Uptime</p>
            </div>
          </div>
        </div>
      </section>

      <section id="regions" className="mx-auto max-w-5xl px-4 pb-16 sm:px-8">
        <div id="arena" className="rounded-2xl border border-white/12 bg-white/[0.03] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase sm:text-3xl">
              <Trophy className="h-5 w-5 text-[#00D4E5]" /> Regional Node Status
            </h2>
            <div className="flex flex-wrap gap-2">
              {regions.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRegion(r.id)}
                  className={`rounded px-3 py-1.5 font-mono text-xs font-bold cursor-pointer ${
                    region === r.id ? 'bg-[#00D4E5] text-[#07080D]' : 'border border-white/20 text-white/70'
                  }`}
                >
                  {r.id}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="border border-white/10 bg-black/40 p-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/45">Region</p>
              <p className="mt-1 font-display text-2xl font-bold">{currentRegion.label}</p>
            </div>
            <div className="border border-white/10 bg-black/40 p-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/45">Average Ping</p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#00D4E5]">{currentRegion.ping}</p>
            </div>
            <div className="border border-white/10 bg-black/40 p-5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/45">Edge PoPs</p>
              <p className="mt-1 text-sm font-semibold">{currentRegion.servers}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// 7. PRITAM — dark burgundy/violet personal visual storytelling portfolio
export function PritamSite() {
  const works = [
    { title: 'Solstice Editorial', role: 'Creative Direction', year: '2025' },
    { title: 'Neon Harbor Film', role: 'Visual Storytelling', year: '2025' },
    { title: 'Monolith Campaign', role: 'Art Direction', year: '2024' },
  ];
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_25%_15%,#3B1B2E_0%,#140B14_48%,#0B0810_100%)] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#140B14]/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-8">
          <span className="font-display text-2xl font-extrabold tracking-tight">Pritam.</span>
          <a href="#work" className="rounded-full bg-[#FF6B6B] px-5 py-2 text-xs font-bold text-black hover:bg-[#ff8585]">
            Book Me
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-8 sm:py-32">
        <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1 text-[11px] uppercase tracking-[0.18em] text-[#FF9B9B]">
          Director &amp; Visual Storyteller
        </span>
        <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.02] sm:text-7xl">
          Creating{' '}
          <span className="bg-gradient-to-r from-[#FF7B7B] via-[#C69BFF] to-[#8FB8FF] bg-clip-text text-transparent">
            Visual Stories
          </span>{' '}
          That Captivate
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
          Independent direction across editorial photography, brand films, and campaign art direction crafted with restraint and mood.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#work" className="rounded-full bg-[#FF6B6B] px-7 py-3 text-xs font-bold text-black hover:bg-[#ff8585]">
            Explore Work
          </a>
          <a href="#contact" className="rounded-full border border-white/25 px-7 py-3 text-xs font-bold text-white hover:bg-white/10">
            Get in Touch
          </a>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-5xl px-4 pb-20 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-3">
          {works.map((w) => (
            <button
              key={w.title}
              type="button"
              onClick={() => setSelected(w)}
              className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 text-left transition-colors hover:border-[#FF6B6B]/60 cursor-pointer"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF9B9B]">{w.year}</span>
              <h2 className="mt-3 font-display text-2xl font-bold">{w.title}</h2>
              <p className="mt-1 text-xs text-white/60">{w.role}</p>
            </button>
          ))}
        </div>
        {selected && (
          <div id="contact" className="mt-6 rounded-2xl border border-[#FF6B6B]/40 bg-white/[0.06] p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF9B9B]">Selected Piece</p>
            <p className="mt-2 font-display text-3xl font-bold">{selected.title}</p>
            <p className="mt-1 text-sm text-white/70">{selected.role} · {selected.year}</p>
          </div>
        )}
      </section>
    </div>
  );
}

// 8. KRISTY TAROT — monochrome editorial serif + crimson Sign Up + interactive Daily Card Pull
export function KristySite() {
  const deck = [
    { name: 'The Guide', numeral: 'IX', meaning: 'Pause before rushing. Clarity arrives when you listen quietly to your own instincts today.' },
    { name: 'The Voyager', numeral: 'VII', meaning: 'Momentum is on your side — commit to one clear direction instead of hedging three.' },
    { name: 'The Mirror', numeral: 'II', meaning: 'Notice what keeps repeating. A small honest shift changes the entire pattern.' },
  ];
  const [drawn, setDrawn] = useState(null);
  const [booking, setBooking] = useState('3-Card Spread');

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#111]">
      <header className="sticky top-0 z-40 border-b border-black/15 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <span className="font-serif text-xl font-bold tracking-[0.18em]">KRISTY</span>
          <nav className="hidden gap-7 text-xs uppercase tracking-[0.16em] text-black/65 sm:flex">
            <a href="#pull" className="hover:text-black">Daily Pull</a>
            <a href="#readings" className="hover:text-black">Readings</a>
          </nav>
          <a href="#readings" className="rounded-full bg-[#D63353] px-5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b82542]">
            Sign Up
          </a>
        </div>
      </header>

      <section className="border-b border-black/15 bg-white py-20 text-center sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <p className="text-xs uppercase tracking-[0.3em] text-black/50">Daily Guidance &amp; Readings</p>
          <h1 className="mt-4 font-serif text-6xl font-bold tracking-[0.06em] sm:text-8xl">KRISTY</h1>
          <p className="mt-2 font-serif text-xl italic tracking-[0.22em] text-black/70 sm:text-2xl">
            TAROT READING
          </p>

          {/* Interactive monochrome card pull */}
          <div id="pull" className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-4 sm:gap-6">
            {deck.map((card, i) => {
              const isFlipped = drawn === i;
              return (
                <button
                  key={card.name}
                  type="button"
                  onClick={() => setDrawn(i)}
                  className={`group flex aspect-[2/3] flex-col items-center justify-between border-2 border-black p-3 transition-transform hover:-translate-y-1 cursor-pointer sm:p-5 ${
                    isFlipped ? 'bg-white text-black shadow-[6px_6px_0_#D63353]' : 'bg-[#111] text-white shadow-[6px_6px_0_#00000020]'
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em]">{card.numeral}</span>
                  {isFlipped ? (
                    <span className="font-serif text-lg font-bold sm:text-2xl">{card.name}</span>
                  ) : (
                    <Sparkles className="h-7 w-7 text-white/70 transition-transform group-hover:rotate-12" />
                  )}
                  <span className="text-[9px] uppercase tracking-[0.2em]">
                    {isFlipped ? 'Revealed' : 'Tap to Pull'}
                  </span>
                </button>
              );
            })}
          </div>

          {drawn !== null && (
            <div className="mx-auto mt-8 max-w-lg border border-black bg-[#FAF9F7] p-6">
              <p className="font-serif text-2xl font-bold">{deck[drawn].name}</p>
              <p className="mt-2 text-sm leading-relaxed text-black/75">{deck[drawn].meaning}</p>
            </div>
          )}
        </div>
      </section>

      <section id="readings" className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-8">
        <h2 className="font-serif text-4xl font-bold">Book a Session</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {['Single Card Pull', '3-Card Spread', 'Full Year Reading'].map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setBooking(opt)}
              className={`border-2 p-6 text-center cursor-pointer ${
                booking === opt ? 'border-[#D63353] bg-white shadow-[4px_4px_0_#D63353]' : 'border-black/20 bg-white'
              }`}
            >
              <p className="font-serif text-xl font-bold">{opt}</p>
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.18em] text-black/55">
          Selected: <strong className="text-[#D63353]">{booking}</strong>
        </p>
      </section>
    </div>
  );
}
