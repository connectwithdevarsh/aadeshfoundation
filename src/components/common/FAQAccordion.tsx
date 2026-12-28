import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../types/foundation';

interface FAQAccordionProps {
  items: FaqItem[];
  defaultOpenId?: string;
}

export function FAQAccordion({ items, defaultOpenId }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? (items[0]?.id ?? null)
  );

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
              isOpen
                ? 'border-[#0AB51A] shadow-sm shadow-[#12552A]/8'
                : 'border-[#12552A]/12 hover:border-[#12552A]/28'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-display text-[1rem] font-bold text-[#12552A] sm:px-6 sm:py-5 sm:text-[1.03rem] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#12552A]"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                  isOpen
                    ? 'rotate-180 bg-[#0AB51A] text-white'
                    : 'bg-[#E8FFF4] text-[#12552A]'
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#12552A]/10 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[#202522]/82 sm:px-6">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
