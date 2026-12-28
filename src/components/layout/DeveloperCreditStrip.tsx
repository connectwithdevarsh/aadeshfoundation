import developerLogoSrc from '../../assets/developer-logo.svg';
import { SectionReveal } from '../common/SectionReveal';

const DEVELOPER_PORTFOLIO_URL = 'https://devarshsathiya.is-a.dev/';

export function DeveloperCreditStrip() {
  return (
    <aside
      aria-label="Website developer credit"
      className="border-t border-[#0D6E6E]/10 bg-[#F3FAF7] py-4 sm:py-5"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <SectionReveal>
          <a
            href={DEVELOPER_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="af-card-transition af-card-idle group flex flex-col items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-center sm:flex-row sm:px-6 sm:py-3.5 sm:text-left"
          >
            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <img
                src={developerLogoSrc}
                alt="Devarsh Sathiya developer logo"
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-8 w-8 shrink-0 object-contain transition-transform duration-300 motion-safe:group-hover:scale-105"
              />
              <span className="font-display text-xs font-semibold tracking-[-0.01em] text-[#0D2622] transition-colors duration-200 group-hover:text-[#0D6E6E] sm:text-sm">
                Designed &amp; Developed by Devarsh
              </span>
            </div>

            <span className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-[#0D6E6E]/20 bg-[#E5F6EE]/80 px-4 py-1.5 font-display text-xs font-bold text-[#0D6E6E] transition-all duration-200 group-hover:border-[#0D6E6E] group-hover:bg-[#0D6E6E] group-hover:text-white group-active:scale-[0.98] group-active:bg-[#074444] group-active:text-white">
              <span>Connect with Developer</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </span>
          </a>
        </SectionReveal>
      </div>
    </aside>
  );
}
