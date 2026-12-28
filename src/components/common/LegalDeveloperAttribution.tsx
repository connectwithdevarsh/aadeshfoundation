import { ArrowUpRight } from 'lucide-react';
import { SectionReveal } from './SectionReveal';

export function LegalDeveloperAttribution() {
  return (
    <section
      aria-label="Website Design and Development"
      className="mt-10"
    >
      <SectionReveal>
        <div className="rounded-[24px] border border-[#0D6E6E]/12 bg-[#F6FAF8] p-6 sm:p-8">
          <h2 className="font-display text-lg font-extrabold text-[#0D6E6E] sm:text-xl">
            Website Design &amp; Development
          </h2>
          <p className="mt-2 text-[0.96rem] leading-relaxed text-[#0D2622]/85">
            Designed and developed by Devarsh Sathiya.
          </p>

          <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-6">
            <div className="min-w-0">
              <dt className="font-display text-xs font-bold tracking-wider text-[#526360] uppercase">
                Developer Portfolio
              </dt>
              <dd className="mt-1">
                <a
                  href="https://devarshsathiya.is-a.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-1 break-all font-medium text-[#0D6E6E] underline decoration-[#0D6E6E]/35 underline-offset-4 transition-colors hover:text-[#074444] hover:decoration-[#0D6E6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                >
                  <span>https://devarshsathiya.is-a.dev/</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>

            <div className="min-w-0">
              <dt className="font-display text-xs font-bold tracking-wider text-[#526360] uppercase">
                GitHub
              </dt>
              <dd className="mt-1">
                <a
                  href="https://github.com/connectwithdevarsh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-1 break-all font-medium text-[#0D6E6E] underline decoration-[#0D6E6E]/35 underline-offset-4 transition-colors hover:text-[#074444] hover:decoration-[#0D6E6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E]"
                >
                  <span>https://github.com/connectwithdevarsh</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </SectionReveal>
    </section>
  );
}
