import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Info, Search, X } from 'lucide-react';
import { useTranslation } from '../i18n';
import type { FaqCategory, FaqItem } from '../types/foundation';
import { PageHero } from '../components/common/PageHero';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { CTASection } from '../components/common/CTASection';

export function FaqPage() {
  const { t, language } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedCategory('ALL');
  }, [language]);

  const normalizedQuery = query.trim().toLowerCase();
  const categoriesToDisplay =
    selectedCategory === 'ALL' ? t.faq.categories : [selectedCategory];

  const allItems: FaqItem[] = t.faq.items.map((item) => ({
    id: item.id,
    category: item.category as FaqCategory,
    question: item.question,
    answer: item.answer,
  }));

  const matchingCount = allItems.filter((item) => {
    const matchesCat =
      selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesSearch;
  }).length;

  return (
    <div>
      <PageHero
        eyebrow={t.faq.eyebrow}
        title={t.faq.title}
        subtitle={t.faq.subtitle}
        surface="mint"
        breadcrumbs={[
          { label: t.nav.home, href: '/' },
          { label: t.nav.faq },
        ]}
      />

      <div className="border-b border-[#0D6E6E]/10 bg-white">
        <div className="mx-auto flex max-w-[1220px] items-center gap-3 px-4 py-3.5 text-xs font-medium text-[#0D6E6E] sm:px-8 sm:text-sm">
          <Info className="h-4 w-4 shrink-0 text-[#0D6E6E]" />
          <span>{t.common.brandName} · {t.common.regdLabel}</span>
        </div>
      </div>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[960px] px-4 sm:px-8">
          {/* Search Input */}
          <div className="relative mb-5">
            <label htmlFor="faq-search" className="sr-only">
              {t.faq.searchPlaceholder}
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-[#0D6E6E]/55" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.faq.searchPlaceholder}
              className="w-full rounded-2xl border border-[#0D6E6E]/18 bg-white py-3.5 pr-11 pl-11 text-sm text-[#0D2622] shadow-xs placeholder:text-[#0D2622]/45 focus:border-[#0D6E6E] focus:ring-2 focus:ring-[#0D6E6E]/20 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.faq.clearSearch}
                className="absolute top-1/2 right-3 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#0D6E6E] hover:bg-[#E5F6EE]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label={t.faq.title}
            className="flex flex-wrap gap-2"
          >
            {(['ALL', ...t.faq.categories] as const).map((cat) => {
              const active = selectedCategory === cat;
              const label = cat === 'ALL' ? t.campaigns.filterAll : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`af-card-transition relative min-h-[40px] cursor-pointer rounded-full border px-4 py-2 font-display text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6E6E] ${
                    active
                      ? 'border-[#0D6E6E] text-white'
                      : 'af-chip-idle'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="faq-cat-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="af-chip-active absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>

          {matchingCount === 0 && (
            <div className="mt-10 rounded-2xl border border-[#0D6E6E]/12 bg-white p-8 text-center">
              <p className="font-display text-lg font-bold text-[#0D6E6E]">
                {t.faq.noMatches} &ldquo;{query.trim()}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('ALL');
                }}
                className="mt-4 cursor-pointer rounded-full bg-[#0D6E6E] px-5 py-2.5 font-display text-xs font-bold text-white hover:bg-[#095555]"
              >
                {t.faq.resetFilters}
              </button>
            </div>
          )}

          <div className="mt-10 space-y-10">
            {categoriesToDisplay.map((category) => {
              const items = allItems.filter((item) => {
                const matchesCat = item.category === category;
                const matchesSearch =
                  !normalizedQuery ||
                  item.question.toLowerCase().includes(normalizedQuery) ||
                  item.answer.toLowerCase().includes(normalizedQuery);
                return matchesCat && matchesSearch;
              });
              if (items.length === 0) return null;
              return (
                <div key={category}>
                  <h2 className="mb-4 font-display text-xl font-extrabold text-[#0D6E6E]">
                    {category}
                  </h2>
                  <FAQAccordion items={items} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title={t.contact.title}
        description={t.contact.subtitle}
        primaryLabel={t.common.contactUs}
        primaryTo="/contact"
        secondaryLabel={t.common.getInvolved}
        secondaryTo="/get-involved"
      />
    </div>
  );
}
