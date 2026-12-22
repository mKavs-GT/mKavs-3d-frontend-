import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Mail, MessageSquare, Phone } from 'lucide-react';
import { BRAND, BUDGET_TIERS, PROJECT_TYPES } from '../data/siteData';
import { Container, Eyebrow } from '../components/UI';
import { fetchAvailability, submitLead } from '../lib/api';

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  hasDiscord: 'Yes',
  projectType: PROJECT_TYPES[0],
  budgetTier: BUDGET_TIERS[2],
  timeline: '1–2 Months',
  referral: '',
  description: '',
  website: '',
};

export default function ContactPage({ defaultMode = 'project' }) {
  const [mode, setMode] = useState(defaultMode);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);
  const [availability, setAvailability] = useState({
    monthlyCapacity: BRAND.monthlyCapacity,
    slotsRemaining: BRAND.slotsRemaining,
  });

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  useEffect(() => {
    let active = true;
    fetchAvailability()
      .then((data) => {
        if (active && typeof data?.slotsRemaining === 'number' && typeof data?.monthlyCapacity === 'number') {
          setAvailability(data);
        }
      })
      .catch(() => {
        // Keep static BRAND defaults if backend is offline.
      });
    return () => {
      active = false;
    };
  }, []);

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setSubmitting(true);
    try {
      const data = await submitLead({ ...form, mode });
      setSubmitted({
        ...form,
        mode: data.mode || mode,
        id: data.id,
        submittedAt: data.submittedAt,
      });
    } catch (err) {
      setError(err.message || 'Could not submit your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = submitted
    ? `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
        `Hi mKavs Global Tech, I just submitted consultation request ${submitted.id} (${submitted.budgetTier}) for ${submitted.projectType}. Name: ${submitted.name}.`
      )}`
    : BRAND.whatsappUrl;

  return (
    <div className="bg-white text-[#11122E]">
      <section className="relative overflow-hidden bg-[#0B0C20] pt-[102px] pb-16 text-white sm:pt-[128px] sm:pb-20 lg:pt-[148px] lg:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" />
        <Container className="relative z-10">
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-12">
            {/* Left Editorial Pitch (preserving the iconic old site hook!) */}
            <div className="lg:col-span-5">
              <Eyebrow tone="on-dark" className="mb-4 sm:mb-5">
                Start A Project • Limited Intake
              </Eyebrow>
              <h1 className="font-display text-[42px] font-extrabold leading-[0.92] sm:text-[62px] lg:text-[74px]">
                We only take <span className="text-[#FB3450]">4 projects</span> per month.
              </h1>
              <p className="mt-6 text-[17px] leading-[1.6] text-[#D1D8DE]/85">
                Quality over quantity. We are not a template factory — we are a senior multidisciplinary studio. Limiting monthly intake ensures every brand receives full architectural focus.
              </p>

              <ul className="mt-8 space-y-3 border-y border-white/15 py-6 text-[15px] text-white">
                {['Deeper strategic focus', 'Sharper visual direction', 'Cleaner, faster engineering', 'Direct communication — zero middlemen'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-[2px] w-4 bg-[#D90D29]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                  Direct Channels
                </span>
                <div className="space-y-2.5 text-[14px]">
                  <a href={`mailto:${BRAND.email}`} className="flex items-center gap-3 text-[#D1D8DE] hover:text-white">
                    <Mail className="h-4 w-4 text-[#FB3450]" />
                    <span>{BRAND.email}</span>
                  </a>
                  <a href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`} className="flex items-center gap-3 text-[#D1D8DE] hover:text-white">
                    <Phone className="h-4 w-4 text-[#FB3450]" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-[#D1D8DE] hover:text-white"
                  >
                    <MessageSquare className="h-4 w-4 text-[#FB3450]" />
                    <span>Prefer WhatsApp? Message us directly</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="lg:col-span-7 lg:pl-8">
              <div className="border border-white/15 bg-[#11122E] p-5 sm:p-8 lg:p-10">
                {submitted ? (
                  <div className="py-10">
                    <div className="flex h-12 w-12 items-center justify-center bg-[#D90D29]">
                      <Check className="h-6 w-6 text-white" />
                    </div>
                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FB3450]">
                      Request Logged • Ref {submitted.id}
                    </p>
                    <h2 className="mt-2 font-display text-[42px] font-extrabold leading-none text-white">
                      We&apos;ve got your brief, {submitted.name}.
                    </h2>
                    <p className="mt-4 max-w-lg text-[15px] leading-[1.65] text-[#D1D8DE]/85">
                      Our team will review your {mode === 'project' ? `${submitted.projectType} scope (${submitted.budgetTier})` : 'general enquiry'} and respond within one business day.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={whatsappSummary}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-[#D90D29] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#FB3450]"
                      >
                        <span>Continue on WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(INITIAL_FORM);
                          setSubmitted(null);
                        }}
                        className="border border-white/25 px-6 py-3.5 text-[14px] font-semibold text-white hover:border-white cursor-pointer"
                      >
                        Submit Another Brief
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Exact 2 Sitemap Contact Modes */}
                    <div className="grid grid-cols-2 gap-2 border-b border-white/15 pb-5">
                      <Link
                        to="/contact/start-a-project"
                        onClick={() => setMode('project')}
                        className={`py-2.5 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                          mode === 'project'
                            ? 'bg-[#D90D29] text-white'
                            : 'border border-white/20 text-white/70 hover:border-white'
                        }`}
                      >
                        Start a Project
                      </Link>
                      <Link
                        to="/contact/general-enquiry"
                        onClick={() => setMode('enquiry')}
                        className={`py-2.5 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                          mode === 'enquiry'
                            ? 'bg-[#D90D29] text-white'
                            : 'border border-white/20 text-white/70 hover:border-white'
                        }`}
                      >
                        General Enquiry
                      </Link>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-[#FB3450]">
                        {mode === 'project' ? 'Book Your Slot' : 'Send An Enquiry'}
                      </span>
                      <span className="font-mono text-[11px] text-white/60">
                        {availability.slotsRemaining} / {availability.monthlyCapacity} Available
                      </span>
                    </div>

                    {/* Honeypot field hidden from real users */}
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={update('website')}
                      aria-hidden="true"
                      className="hidden"
                    />

                    {error && (
                      <div role="alert" className="border border-[#FB3450] bg-[#D90D29]/15 px-4 py-3 text-[13px] text-white">
                        {error}
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Full Name *</span>
                        <input
                          required
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={update('name')}
                          placeholder="Your name"
                          className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-[16px] text-white placeholder:text-white/30 focus:border-[#D90D29] focus:outline-none sm:text-[15px]"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Company / Brand</span>
                        <input
                          type="text"
                          autoComplete="organization"
                          value={form.company}
                          onChange={update('company')}
                          placeholder="Organization name"
                          className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-[16px] text-white placeholder:text-white/30 focus:border-[#D90D29] focus:outline-none sm:text-[15px]"
                        />
                      </label>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Email Address *</span>
                        <input
                          required
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={update('email')}
                          placeholder="you@company.com"
                          className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-[16px] text-white placeholder:text-white/30 focus:border-[#D90D29] focus:outline-none sm:text-[15px]"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Phone / WhatsApp *</span>
                        <input
                          required
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={update('phone')}
                          placeholder="+91 ..."
                          className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-[16px] text-white placeholder:text-white/30 focus:border-[#D90D29] focus:outline-none sm:text-[15px]"
                        />
                      </label>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Project Type</span>
                        <select
                          value={form.projectType}
                          onChange={update('projectType')}
                          className="mt-2 w-full border-b border-white/25 bg-[#11122E] py-2.5 text-[16px] text-white focus:border-[#D90D29] focus:outline-none sm:text-[15px]"
                        >
                          {PROJECT_TYPES.map((t) => (
                            <option key={t} value={t} className="bg-[#11122E] text-white">
                              {t}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Target Timeline</span>
                        <select
                          value={form.timeline}
                          onChange={update('timeline')}
                          className="mt-2 w-full border-b border-white/25 bg-[#11122E] py-2.5 text-[16px] text-white focus:border-[#D90D29] focus:outline-none sm:text-[15px]"
                        >
                          {['ASAP / 2–4 Weeks', '1–2 Months', '2–3 Months', 'Quarterly / Ongoing'].map((t) => (
                            <option key={t} value={t} className="bg-[#11122E] text-white">
                              {t}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    {/* Discord preference toggle (from original Book Us page!) */}
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                        Do you use Discord for project comms?
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-3">
                        {['Yes', 'No'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, hasDiscord: opt }))}
                            className={`border py-2.5 text-[14px] font-semibold transition-colors cursor-pointer ${
                              form.hasDiscord === opt
                                ? 'border-[#D90D29] bg-[#D90D29] text-white'
                                : 'border-white/20 text-white/70 hover:border-white'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Plan / Tier Selection (from original Book Us page!) */}
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                        Selected Plan / Budget Tier
                      </span>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {BUDGET_TIERS.map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, budgetTier: tier }))}
                            className={`border px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                              form.budgetTier === tier
                                ? 'border-[#FB3450] bg-white text-[#11122E]'
                                : 'border-white/15 text-white/75 hover:border-white/50'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="block">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                        How did you hear about us?
                      </span>
                      <input
                        type="text"
                        value={form.referral}
                        onChange={update('referral')}
                        placeholder="LinkedIn, referral, Google, Instagram..."
                        className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-[16px] text-white placeholder:text-white/30 focus:border-[#D90D29] focus:outline-none sm:text-[15px]"
                      />
                    </label>

                    <label className="block">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                        Tell us about your project *
                      </span>
                      <textarea
                        required
                        rows={4}
                        value={form.description}
                        onChange={update('description')}
                        placeholder="What are you building, what problem should it solve, and any reference links?"
                        className="mt-2 w-full border-b border-white/25 bg-transparent py-2.5 text-[16px] text-white placeholder:text-white/30 focus:border-[#D90D29] focus:outline-none sm:text-[15px]"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex w-full items-center justify-center gap-2 bg-[#D90D29] px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#FB3450] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer sm:w-auto"
                    >
                      <span>{submitting ? 'Submitting...' : 'Start Your Project'}</span>
                      {!submitting && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
