import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className={`${
            compact ? 'w-8 h-8' : 'w-11 h-11'
          } rounded-full object-contain shrink-0`}
          referrerPolicy="no-referrer"
        />
        <span className="flex flex-col leading-none text-right">
          <span
            className={`font-extrabold tracking-tight whitespace-nowrap ${
              compact ? 'text-sm' : 'text-base lg:text-lg'
            } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
          >
            {BRAND.persianName}
          </span>
          {!compact && (
            <span
              dir="ltr"
              className={`text-[10px] font-semibold tracking-[0.12em] mt-1 whitespace-nowrap ${
                isLightText ? 'text-amber-200/85' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.latinName}
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-xl shrink-0 font-extrabold text-sm ${
          compact ? 'w-8 h-8' : 'w-9 h-9'
        } ${
          isLightText
            ? 'bg-white text-[var(--brand-dark)]'
            : 'bg-[var(--brand-dark)] text-white'
        }`}
        aria-hidden="true"
      >
        د
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.12em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-slate-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
