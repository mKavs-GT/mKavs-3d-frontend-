// Uses ONLY approved master raster assets extracted from Filled Red.png & BRAND IDENTITY.pdf.
// Never recreates the wordmark in a font.

export function BrandLogo({ variant = 'dark', showWordmark = true, size = 'md', className = '' }) {
  const iconSizes = {
    sm: 'h-7 w-7',
    md: 'h-8 w-8 sm:h-9 sm:w-9',
    lg: 'h-10 w-10 sm:h-11 sm:w-11',
  };
  const wordmarkSizes = {
    sm: 'h-3.5 sm:h-4',
    md: 'h-[15px] sm:h-[19px]',
    lg: 'h-5 sm:h-6',
  };

  const iconSrc =
    variant === 'red-bg'
      ? '/images/brand/wolf-white.png'
      : variant === 'navy-mark'
        ? '/images/brand/logo-navy.png'
        : '/images/brand/logo-red.png';

  const wordmarkSrc =
    variant === 'light'
      ? '/images/brand/wordmark-dark.png'
      : '/images/brand/wordmark-white.png';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src={iconSrc}
        alt="mKavs emblem"
        className={`${iconSizes[size]} shrink-0 object-contain`}
        draggable={false}
      />
      {showWordmark && (
        <img
          src={wordmarkSrc}
          alt="mKavs Global Tech"
          className={`${wordmarkSizes[size]} w-auto object-contain`}
          draggable={false}
        />
      )}
    </span>
  );
}
