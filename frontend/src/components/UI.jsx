import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function Eyebrow({ children, tone = 'dark', className = '' }) {
  const dot =
    tone === 'light'
      ? 'bg-white'
      : tone === 'on-dark'
        ? 'bg-[#FB3450]'
        : 'bg-[#D90D29]';
  const text =
    tone === 'light'
      ? 'text-white/90'
      : tone === 'on-dark'
        ? 'text-white'
        : tone === 'red'
          ? 'text-[#D90D29]'
          : 'text-[#11122E]';
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.12em] sm:gap-3 sm:text-[14px] sm:tracking-[0.14em] ${text} ${className}`}
    >
      <span className={`h-2 w-2 shrink-0 sm:h-2.5 sm:w-2.5 ${dot}`} aria-hidden="true" />
      {children}
    </span>
  );
}

export function Reveal({ children, delay = 0, y = 20, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const duration = 950;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  arrow = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const base =
    'group inline-flex max-w-full items-center justify-center gap-2 font-sans font-semibold tracking-[0.01em] transition-all duration-200 whitespace-nowrap cursor-pointer select-none';

  const sizes = {
    sm: 'px-4 py-2.5 text-[13px]',
    md: 'px-5 py-3 text-[14px] sm:px-6',
    lg: 'px-5 py-3.5 text-[14px] sm:px-7 sm:py-4 sm:text-[15px]',
  };

  const variants = {
    primary: 'bg-[#D90D29] text-white hover:bg-[#FB3450] border border-[#D90D29] hover:border-[#FB3450]',
    navy: 'bg-[#11122E] text-white hover:bg-[#24245E] border border-[#11122E] hover:border-[#24245E]',
    white: 'bg-white text-[#11122E] hover:bg-[#F3F5F8] border border-white',
    'outline-light': 'bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10',
    'outline-dark': 'bg-transparent text-[#11122E] border border-[#11122E]/25 hover:border-[#11122E] hover:bg-[#11122E] hover:text-white',
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {content}
    </button>
  );
}

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function SectionHeader({ eyebrow, title, description, tone = 'dark', action, className = '' }) {
  const titleColor = tone === 'on-dark' ? 'text-white' : 'text-[#11122E]';
  const descColor = tone === 'on-dark' ? 'text-[#D1D8DE]/80' : 'text-[#50556D]';
  return (
    <div className={`flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <div className="max-w-3xl">
        {eyebrow && (
          <Eyebrow tone={tone === 'on-dark' ? 'on-dark' : 'red'} className="mb-3 sm:mb-4">
            {eyebrow}
          </Eyebrow>
        )}
        <h2
          className={`font-display text-[34px] font-extrabold leading-[0.96] sm:text-[52px] lg:text-[64px] ${titleColor}`}
        >
          {title}
        </h2>
        {description && <p className={`mt-4 max-w-2xl text-[15px] leading-[1.6] sm:mt-5 sm:text-[17px] ${descColor}`}>{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
