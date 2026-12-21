import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { OPEN_ROLES } from '../data/siteData';
import { Button, Container, Eyebrow } from '../components/UI';

const HIRING_STEPS = [
  { num: '01', title: 'Application Review', desc: 'Share real work, repos, or case studies. We value craft over keyword-stuffed PDFs.' },
  { num: '02', title: 'Conversation', desc: 'A focused 25-minute call on goals, thinking style, and what excites you.' },
  { num: '03', title: 'Practical Task', desc: 'A brief, realistic challenge mirroring actual mKavs work — zero marathon take-homes.' },
  { num: '04', title: 'Offer & Onboarding', desc: 'Clear expectations, direct mentorship, and immediate ownership on live projects.' },
];

export default function CareersPage() {
  const [dept, setDept] = useState('All');
  const [selectedRole, setSelectedRole] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const departments = ['All', ...Array.from(new Set(OPEN_ROLES.map((r) => r.department)))];
  const visible = dept === 'All' ? OPEN_ROLES : OPEN_ROLES.filter((r) => r.department === dept);

  const handleApply = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-[#11122E]">
      <section className="border-b border-[#D1D8DE] bg-[#F8F9FB] pt-[128px] pb-20 lg:pt-[148px]">
        <Container>
          <Eyebrow tone="red" className="mb-4">
            Careers At mKavs
          </Eyebrow>
          <h1 className="max-w-4xl font-display text-[52px] font-extrabold leading-[0.9] text-[#11122E] sm:text-[70px] lg:text-[84px]">
            High standards. Small team. Real ownership.
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-[1.6] text-[#50556D]">
            We intentionally stay lean and collaborative. If you care deeply about alignment, clean engineering, honest communication, and shipping work you&apos;re proud to put your name on — we should talk.
          </p>
        </Container>
      </section>

      {/* Open Roles */}
      <section className="py-20">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow tone="red" className="mb-3">
                Open Positions
              </Eyebrow>
              <h2 className="font-display text-[42px] font-extrabold leading-none text-[#11122E] sm:text-[52px]">
                Current opportunities.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {departments.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDept(d)}
                  className={`px-4 py-2 text-[13px] font-semibold cursor-pointer ${dept === d
                    ? 'bg-[#11122E] text-white'
                    : 'border border-[#D1D8DE] bg-white text-[#50556D] hover:border-[#11122E]'
                    }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 divide-y divide-[#D1D8DE] border-y border-[#D1D8DE]">
            {visible.map((role) => (
              <div
                key={role.id}
                className="flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6F758E]">
                    <span className="text-[#D90D29]">{role.department}</span>
                    <span>•</span>
                    <span>{role.type}</span>
                    <span>•</span>
                    <span>{role.level}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[32px] font-extrabold leading-tight text-[#11122E]">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[#50556D]">{role.summary}</p>
                </div>
                <Button
                  variant="navy"
                  arrow
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedRole(role);
                  }}
                >
                  Apply Now
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How Hiring Works */}
      <section className="border-t border-[#D1D8DE] bg-[#F8F9FB] py-20">
        <Container>
          <Eyebrow tone="red" className="mb-3">
            How Hiring Works
          </Eyebrow>
          <h2 className="font-display text-[40px] font-extrabold leading-none text-[#11122E] sm:text-[50px]">
            Four respectful steps.
          </h2>
          <div className="mt-12 grid gap-px bg-[#D1D8DE] border border-[#D1D8DE] sm:grid-cols-2 lg:grid-cols-4">
            {HIRING_STEPS.map((s) => (
              <div key={s.num} className="bg-white p-7">
                <span className="font-mono text-[11px] text-[#D90D29]">{s.num}</span>
                <h3 className="mt-3 font-display text-[26px] font-bold text-[#11122E]">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#50556D]">{s.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Application Drawer */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#0B0C20]/70 backdrop-blur-sm"
            onClick={() => setSelectedRole(null)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-full max-w-lg overflow-y-auto bg-white p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#D1D8DE] pb-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D90D29]">
                    {selectedRole.department}
                  </span>
                  <h3 className="mt-1 font-display text-[32px] font-extrabold leading-tight text-[#11122E]">
                    {selectedRole.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  className="border border-[#D1D8DE] p-2 hover:border-[#11122E] cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <p className="text-[14px] font-semibold text-[#11122E]">What we look for:</p>
                <ul className="mt-3 space-y-2 text-[14px] text-[#50556D]">
                  {selectedRole.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D90D29]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {submitted ? (
                <div className="mt-8 border border-[#11122E] bg-[#F8F9FB] p-6">
                  <Check className="h-6 w-6 text-[#D90D29]" />
                  <h4 className="mt-3 font-display text-[28px] font-bold text-[#11122E]">Application received.</h4>
                  <p className="mt-2 text-[14px] text-[#50556D]">
                    Our Head of HR &amp; Operations will review your profile and follow up via email.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApply} className="mt-8 space-y-4">
                  <input required type="text" placeholder="Full Name" className="w-full border border-[#D1D8DE] px-4 py-3 text-[14px] focus:border-[#D90D29] focus:outline-none" />
                  <input required type="email" placeholder="Email Address" className="w-full border border-[#D1D8DE] px-4 py-3 text-[14px] focus:border-[#D90D29] focus:outline-none" />
                  <input required type="url" placeholder="Portfolio / GitHub / LinkedIn URL" className="w-full border border-[#D1D8DE] px-4 py-3 text-[14px] focus:border-[#D90D29] focus:outline-none" />
                  <textarea rows={4} placeholder="Tell us about something you built and are proud of." className="w-full border border-[#D1D8DE] px-4 py-3 text-[14px] focus:border-[#D90D29] focus:outline-none" />
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 bg-[#D90D29] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#FB3450] cursor-pointer"
                  >
                    <span>Submit Application</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
