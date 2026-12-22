import { useState } from 'react';
import { ArrowRight, Bookmark, Check, ChevronDown, Heart, MapPin, Minus, Plus, Search, ShoppingBag, Sparkles, Star, X } from 'lucide-react';

// 1. SLICK Art Tools — bold comic/manga marker storefront (white + black comic borders + #00C2FF electric cyan)
export function SlickSite() {
  const products = [
    { id: 'fineliner', name: 'SLICK Precision Fineliner Set', tip: '0.05 – 0.8mm Archival Ink', price: 24, badge: 'BESTSELLER', desc: 'Crisp waterproof ink built for manga line art, cross-hatching, and zero smudge over alcohol markers.' },
    { id: 'alcohol-48', name: 'Studio Alcohol Marker — 48 Pack', tip: 'Dual Chisel + Brush Nib', price: 79, badge: 'ZERO BLEED', desc: 'Blendable, fast-drying alcohol pigment tuned for comic illustrations and industrial sketches.' },
    { id: 'brush-ink', name: 'Kuro Brush Pen Pro', tip: 'Flexible Synthetic Hair Nib', price: 18, badge: 'NEW DROP', desc: 'Switch effortlessly from razor-thin speedlines to heavy solid blacks in a single stroke.' },
    { id: 'paper-pad', name: 'Bristol Comic Pad (A4)', tip: '250gsm Ultra-Smooth', price: 21, badge: 'PAPER', desc: 'Heavyweight bright-white board engineered to resist feathering and marker bleed-through.' },
  ];

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedTip, setSelectedTip] = useState('All');

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-[#00C2FF] selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b-[3px] border-black bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <div className="font-display text-3xl font-black italic tracking-tighter">
            SLICK<span className="text-[#00C2FF]">.</span>
          </div>
          <nav className="hidden items-center gap-7 text-xs font-extrabold uppercase tracking-[0.14em] sm:flex">
            <a href="#products" className="hover:text-[#0099CC]">Products</a>
            <a href="#specs" className="hover:text-[#0099CC]">Specs</a>
            <a href="#strokes" className="hover:text-[#0099CC]">Gallery</a>
          </nav>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 border-[2px] border-black bg-black px-4 py-2 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-[3px_3px_0_#00C2FF] transition-transform active:translate-x-[2px] active:translate-y-[2px] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#00C2FF]" />
            <span>Cart ({cartCount})</span>
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b-[3px] border-black bg-[radial-gradient(#00000018_1px,transparent_1px)] [background-size:16px_16px] py-14 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative border-[3px] border-black bg-white p-6 shadow-[8px_8px_0_#000] sm:p-10">
              <span className="inline-block border-[2px] border-black bg-[#00C2FF] px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em]">
                Manga &amp; Ink Studio Gear
              </span>
              <h1 className="mt-5 font-display text-5xl font-black uppercase leading-[0.88] tracking-tight sm:text-7xl">
                Precision for bold ideas.
              </h1>
              <span className="mt-2 block h-2 w-28 bg-[#00C2FF]" />
            </div>

            <p className="mt-7 max-w-xl text-base font-medium leading-relaxed sm:text-lg">
              Professional alcohol-based markers &amp; archival liners.{' '}
              <span className="bg-[#00C2FF] px-1.5 py-0.5 font-extrabold">Zero bleed.</span>{' '}
              100% impact.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="#products"
                className="border-[3px] border-black bg-[#00C2FF] px-7 py-3.5 text-sm font-black uppercase tracking-[0.12em] text-black shadow-[5px_5px_0_#000] transition-transform hover:-translate-y-0.5"
              >
                Shop The Set
              </a>
              <a
                href="#specs"
                className="border-[3px] border-black bg-white px-7 py-3.5 text-sm font-black uppercase tracking-[0.12em] text-black shadow-[5px_5px_0_#000] transition-transform hover:-translate-y-0.5"
              >
                See Specs
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden border-[3px] border-black bg-white p-3 shadow-[8px_8px_0_#00C2FF]">
              <img src="/images/projects/slick-art-tools.jpg" alt="SLICK marker kit" className="aspect-[4/3] w-full border-[2px] border-black object-cover" />
              <div className="mt-3 flex items-center justify-between border-t-[2px] border-black pt-3 text-xs font-black uppercase">
                <span>Series 04 / Ink Edition</span>
                <span className="text-[#0099CC]">In Stock</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0099CC]">Featured Lineup</p>
            <h2 className="mt-1 font-display text-4xl font-black uppercase sm:text-5xl">Pick your weapon.</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'BESTSELLER', 'ZERO BLEED', 'NEW DROP'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTip(tag)}
                className={`border-[2px] border-black px-3 py-1.5 text-[11px] font-black uppercase cursor-pointer ${
                  selectedTip === tag ? 'bg-black text-[#00C2FF]' : 'bg-white hover:bg-[#00C2FF]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products
            .filter((p) => selectedTip === 'All' || p.badge === selectedTip)
            .map((product) => (
              <div key={product.id} className="flex flex-col justify-between border-[3px] border-black bg-white p-5 shadow-[5px_5px_0_#000]">
                <div>
                  <span className="inline-block border-[2px] border-black bg-[#00C2FF] px-2 py-0.5 text-[10px] font-black uppercase">
                    {product.badge}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-black leading-tight uppercase">{product.name}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.08em] text-black/60">{product.tip}</p>
                  <p className="mt-3 text-sm leading-relaxed text-black/75">{product.desc}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t-[2px] border-black pt-4">
                  <span className="font-display text-3xl font-black">${product.price}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="border-[2px] border-black bg-black px-3.5 py-2 text-xs font-black uppercase text-white hover:bg-[#00C2FF] hover:text-black cursor-pointer"
                  >
                    Add +
                  </button>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="border-y-[3px] border-black bg-black py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#00C2FF]">Technical Breakdown</p>
          <h2 className="mt-1 font-display text-4xl font-black uppercase sm:text-5xl">Engineered for heavy inking.</h2>
          <div className="mt-10 grid gap-px border-[2px] border-white/25 bg-white/25 sm:grid-cols-4">
            {[
              { label: 'Dry Time', val: '< 2 sec' },
              { label: 'Ink Base', val: 'Archival Pigment' },
              { label: 'Lightfastness', val: '100+ Years' },
              { label: 'Bleed Rating', val: '0% Feather' },
            ].map((s) => (
              <div key={s.label} className="bg-black p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00C2FF]">{s.label}</p>
                <p className="mt-2 font-display text-3xl font-black uppercase">{s.val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comic Stroke Gallery */}
      <section id="strokes" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 className="font-display text-3xl font-black uppercase sm:text-4xl">Line weight comparison</h2>
        <div className="mt-6 space-y-4 border-[3px] border-black bg-white p-6 shadow-[6px_6px_0_#000]">
          {[
            { name: '0.05mm Ultra Fine', h: 'h-[1px]' },
            { name: '0.20mm Detail', h: 'h-[2px]' },
            { name: '0.50mm Primary', h: 'h-[4px]' },
            { name: 'Brush Heavy Fill', h: 'h-[10px]' },
          ].map((line) => (
            <div key={line.name} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
              <span className="w-40 shrink-0 text-xs font-black uppercase">{line.name}</span>
              <div className={`flex-1 bg-black ${line.h}`} />
            </div>
          ))}
        </div>
      </section>

      {/* Slide Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={() => setCartOpen(false)}>
          <div className="flex h-full w-full max-w-sm flex-col border-l-[3px] border-black bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b-[3px] border-black pb-4">
              <h3 className="font-display text-3xl font-black uppercase">Your Cart</h3>
              <button type="button" onClick={() => setCartOpen(false)} className="border-[2px] border-black p-1.5 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-4 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-sm font-semibold text-black/60">Your cart is empty. Add a marker set to test the flow.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 border-[2px] border-black p-3">
                    <div>
                      <p className="text-sm font-black uppercase">{item.name}</p>
                      <p className="text-xs font-bold text-[#0099CC]">${item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => updateQty(item.id, -1)} className="border border-black p-1 cursor-pointer"><Minus className="h-3 w-3" /></button>
                      <span className="w-5 text-center text-xs font-black">{item.qty}</span>
                      <button type="button" onClick={() => updateQty(item.id, 1)} className="border border-black p-1 cursor-pointer"><Plus className="h-3 w-3" /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="border-t-[3px] border-black pt-4">
              <div className="flex justify-between text-lg font-black uppercase">
                <span>Total</span>
                <span>${cartTotal}</span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-4 w-full border-[3px] border-black bg-[#00C2FF] py-3 text-sm font-black uppercase shadow-[4px_4px_0_#000] cursor-pointer"
              >
                Checkout Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// 2. JERI — Joint Effort Rescue Initiative (deep purple #6B3483 + warm coral #E85D75 + clean white)
export function JeriSite() {
  const dogs = [
    { name: 'Buddy', age: '2 yrs', size: 'Medium', tag: 'Friendly', desc: 'Gentle lab mix who loves park walks and afternoon naps.' },
    { name: 'Milo', age: '8 mos', size: 'Small', tag: 'Puppy', desc: 'Playful, vaccinated, and ready to learn with a loving family.' },
    { name: 'Luna', age: '3 yrs', size: 'Large', tag: 'Calm', desc: 'House-trained shepherd mix with a heart of gold.' },
    { name: 'Coco', age: '1.5 yrs', size: 'Small', tag: 'Energetic', desc: 'Cheerful companion great with kids and other rescues.' },
  ];
  const [sizeFilter, setSizeFilter] = useState('All');
  const [donation, setDonation] = useState(25);
  const [donated, setDonated] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#23192D]">
      <header className="sticky top-0 z-40 bg-[#6B3483] text-white shadow-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight">
            <Heart className="h-5 w-5 fill-[#FF7B93] text-[#FF7B93]" />
            <span>JERI</span>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-white/90 sm:flex">
            <a href="#dogs" className="hover:text-white">Meet Dogs</a>
            <a href="#impact" className="hover:text-white">Impact</a>
            <a href="#donate" className="hover:text-white">Support</a>
          </nav>
          <a href="#donate" className="rounded-full bg-[#E85D75] px-5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#d84a63]">
            Donate Now
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#2D1A3B] py-20 text-white sm:py-28">
        <img src="/images/projects/jeri-corporate.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-8">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFD3DC]">
            Animal Rescue &amp; Welfare
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-6xl">
            Joint Effort Rescue Initiative
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg">
            Giving every rescued dog medical care, shelter, and a safe path into a permanent loving home.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#dogs" className="rounded-full bg-[#E85D75] px-7 py-3 text-sm font-bold text-white hover:bg-[#d84a63]">
              Meet Our Dogs
            </a>
            <a href="#donate" className="rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20">
              Find Your Match
            </a>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="border-b border-[#E7DFF0] bg-white py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-4 text-center sm:px-8">
          {[
            { num: '850+', label: 'Dogs Rescued' },
            { num: '620+', label: 'Happy Adoptions' },
            { num: '140+', label: 'Active Fosters' },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl font-extrabold text-[#6B3483] sm:text-5xl">{s.num}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#6B5E78]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dogs */}
      <section id="dogs" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E85D75]">Ready For Home</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-[#23192D] sm:text-5xl">Meet our rescues</h2>
          </div>
          <div className="flex gap-2">
            {['All', 'Small', 'Medium', 'Large'].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSizeFilter(sz)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer ${
                  sizeFilter === sz ? 'bg-[#6B3483] text-white' : 'border border-[#D8CCE6] bg-white text-[#6B3483]'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dogs
            .filter((d) => sizeFilter === 'All' || d.size === sizeFilter)
            .map((dog) => (
              <div key={dog.name} className="overflow-hidden rounded-2xl border border-[#E7DFF0] bg-white shadow-sm">
                <div className="flex h-36 items-center justify-center bg-gradient-to-br from-[#6B3483]/15 to-[#E85D75]/20 font-display text-5xl font-black text-[#6B3483]/40">
                  {dog.name[0]}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-bold">{dog.name}</h3>
                    <span className="rounded-full bg-[#F3EBF8] px-2.5 py-0.5 text-[11px] font-bold text-[#6B3483]">{dog.tag}</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#6B5E78]">{dog.age} • {dog.size}</p>
                  <p className="mt-2.5 text-sm text-[#4A3F57]">{dog.desc}</p>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Donate */}
      <section id="donate" className="bg-[#6B3483] py-16 text-white">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-8">
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">Help us care &amp; save lives.</h2>
          <p className="mt-3 text-sm text-white/80">Every contribution funds meals, vaccinations, and shelter care.</p>
          <div className="mt-7 flex justify-center gap-3">
            {[15, 25, 50, 100].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => { setDonation(amt); setDonated(false); }}
                className={`rounded-full px-5 py-2.5 text-sm font-bold cursor-pointer ${
                  donation === amt ? 'bg-[#E85D75] text-white' : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                ${amt}
              </button>
            ))}
          </div>
          {donated ? (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold">
              <Check className="h-4 w-4 text-[#9AF0C1]" /> Thank you — demo pledge of ${donation} recorded!
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setDonated(true)}
              className="mt-6 rounded-full bg-white px-8 py-3 text-sm font-extrabold text-[#6B3483] hover:bg-[#FFD3DC] cursor-pointer"
            >
              Pledge ${donation} (Demo)
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

// 3. WAYPOINT — travel / hidden destinations discovery (obsidian + violet/magenta glow + search bar)
export function WaypointSite() {
  const destinations = [
    { name: 'Rio de Janeiro', country: 'Brazil', tag: 'Coastal', desc: 'Golden peaks, hidden viewpoints, and sunset bays above the city.' },
    { name: 'Kyoto Bamboo Paths', country: 'Japan', tag: 'Culture', desc: 'Quiet lantern alleys, cedar shrines, and misty morning trails.' },
    { name: 'Lofoten Islands', country: 'Norway', tag: 'Arctic', desc: 'Sharp fjords rising straight from emerald water under midnight skies.' },
    { name: 'Petra Canyons', country: 'Jordan', tag: 'Heritage', desc: 'Rose-red sandstone corridors leading into ancient carved facades.' },
    { name: 'Cappadocia', country: 'Turkey', tag: 'Valleys', desc: 'Dawn hot-air balloons drifting over volcanic rock chimneys.' },
    { name: 'Patagonia Ridge', country: 'Chile', tag: 'Adventure', desc: 'Glacier lakes, granite spires, and untouched southern trails.' },
  ];

  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState([]);

  const toggleSave = (name) => {
    setSaved((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  };

  const results = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.country.toLowerCase().includes(query.toLowerCase()) ||
      d.tag.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0D0914] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D0914]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2 font-display text-xl font-extrabold tracking-[0.14em] uppercase">
            <MapPin className="h-4 w-4 text-[#E16AF5]" />
            <span>Waypoint</span>
          </div>
          <nav className="hidden gap-6 text-xs font-semibold uppercase tracking-[0.1em] text-white/70 sm:flex">
            <a href="#destinations" className="hover:text-white">Explore</a>
            <span>Saved ({saved.length})</span>
          </nav>
          <a href="#destinations" className="rounded-full bg-[#C94FE0] px-4 py-2 text-xs font-bold text-white hover:bg-[#b53ecc]">
            Explore
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <img src="/images/projects/waypoint-logistics.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(201,79,224,0.32),transparent_65%)]" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-8">
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-6xl">
            Discover the{' '}
            <span className="text-[#F09BFF] drop-shadow-[0_0_24px_rgba(225,106,245,0.65)]">Hidden Wonders</span>{' '}
            of the World
          </h1>
          <p className="mt-4 text-sm text-white/75 sm:text-base">
            Curated trails, off-grid towns, and unforgettable overlooks mapped by travelers.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-full border border-white/20 bg-white/10 p-2 backdrop-blur-md">
            <Search className="ml-3 h-4 w-4 shrink-0 text-white/60" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, countries, vibes..."
              className="w-full bg-transparent px-2 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
            />
          </div>

          <a href="#destinations" className="mt-6 inline-block rounded-full bg-white px-7 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-[#0D0914] hover:bg-[#F09BFF]">
            Browse All Destinations
          </a>
        </div>
      </section>

      {/* Grid */}
      <section id="destinations" className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((d) => {
            const isSaved = saved.includes(d.name);
            return (
              <div key={d.name} className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors hover:border-[#C94FE0]/60">
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-[#C94FE0]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F09BFF]">
                    {d.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSave(d.name)}
                    aria-label={`Save ${d.name}`}
                    className="text-white/60 hover:text-[#F09BFF] cursor-pointer"
                  >
                    <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#F09BFF] text-[#F09BFF]' : ''}`} />
                  </button>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">{d.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">{d.country}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{d.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

// 4. SERCH — creator growth platform (white top bar + #C9F269 lime highlight + #F46036 coral CTA)
export function SerchSite() {
  const tracks = [
    { id: 'content', label: 'Content Engine', title: 'Turn casual viewers into loyal followers.', points: ['Short-form hook scripting', 'Repeatable content pillars', 'Weekly retention reviews'] },
    { id: 'deals', label: 'Brand Partnerships', title: 'Pitch, price, and close real sponsorships.', points: ['Media kit design & positioning', 'Inbound brand deal triage', 'Fair rate benchmarks'] },
    { id: 'community', label: 'Community', title: 'Build an audience that actually buys.', points: ['Newsletter & Discord funnels', 'Member launch calendars', 'Direct fan feedback loops'] },
  ];
  const faqs = [
    { q: 'Who is Serch built for?', a: 'Independent creators, podcasters, educators, and small studios looking for durable growth instead of vanity metrics.' },
    { q: 'Do I keep full ownership of my content?', a: '100% — you own every channel, list, asset, and sponsor relationship.' },
  ];

  const [activeTrack, setActiveTrack] = useState(tracks[0].id);
  const [openFaq, setOpenFaq] = useState(0);
  const current = tracks.find((t) => t.id === activeTrack);

  return (
    <div className="min-h-screen bg-white text-[#151515]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2 font-display text-2xl font-extrabold">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-black text-xs font-black text-[#C9F269]">S</span>
            <span className="text-[#629418]">Serch</span>
          </div>
          <nav className="hidden gap-6 text-xs font-semibold text-black/70 sm:flex">
            <a href="#programs" className="hover:text-black">Programs</a>
            <a href="#faqs" className="hover:text-black">FAQs</a>
          </nav>
          <a href="#programs" className="rounded-full bg-[#F46036] px-5 py-2 text-xs font-bold text-white hover:bg-[#dc4e26]">
            Get Started
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1D1C1A] py-20 text-white sm:py-28">
        <img src="/images/projects/serch.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-8">
          <span className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]">
            Creator Growth Hub
          </span>
          <h1 className="mt-5 font-display text-4xl font-black uppercase leading-[0.95] sm:text-7xl">
            We grow <span className="text-[#C9F269]">creators</span>, not just numbers.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/80 sm:text-base">
            Actionable strategy, sponsor positioning, and community systems built around real creative careers.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#programs" className="rounded-full bg-[#F46036] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#dc4e26]">
              Start Growing
            </a>
            <a href="#faqs" className="rounded-full border border-white/40 px-7 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-white/10">
              Learn More
            </a>
          </div>
          <div className="mt-10 flex items-center justify-center gap-2">
            {['#C9F269', '#F46036', '#FFFFFF', '#9FD356'].map((c, i) => (
              <span key={i} className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-black text-black" style={{ backgroundColor: c }}>
                {['AK', 'SR', 'MJ', '+2k'][i]}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section id="programs" className="mx-auto max-w-5xl px-4 py-16 sm:px-8">
        <div className="flex flex-wrap justify-center gap-2">
          {tracks.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTrack(t.id)}
              className={`rounded-full px-5 py-2 text-xs font-extrabold uppercase tracking-[0.08em] cursor-pointer ${
                activeTrack === t.id ? 'bg-black text-[#C9F269]' : 'border border-black/15 text-black/70 hover:border-black'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-black/10 bg-[#F7F9F4] p-8 sm:p-10">
          <h2 className="font-display text-3xl font-black sm:text-4xl">{current.title}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {current.points.map((pt) => (
              <li key={pt} className="flex items-center gap-2 rounded-xl bg-white p-4 text-sm font-semibold shadow-sm">
                <Check className="h-4 w-4 shrink-0 text-[#F46036]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="mx-auto max-w-3xl px-4 pb-20 sm:px-8">
        <h2 className="font-display text-3xl font-black">FAQs</h2>
        <div className="mt-5 divide-y divide-black/10 border-y border-black/10">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="flex w-full items-center justify-between py-4 text-left text-sm font-bold cursor-pointer"
              >
                <span>{f.q}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${openFaq === i ? 'rotate-180 text-[#F46036]' : ''}`} />
              </button>
              {openFaq === i && <p className="pb-4 text-sm text-black/70">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
