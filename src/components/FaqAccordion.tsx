import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SimpleFAQ {
  id?: string;
  question: string;
  answer: string;
}

export const FaqAccordion: React.FC<{ items: SimpleFAQ[] }> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D9E6F2] border border-[#D9E6F2] rounded-3xl overflow-hidden bg-white shadow-[0_8px_24px_-16px_rgba(7,30,52,0.08)]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${item.id || index}`;
        const buttonId = `faq-btn-${item.id || index}`;
        return (
          <div key={item.id || item.question}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between gap-4 py-5 px-6 text-left hover:bg-[#EEF5FA]/60 transition-colors cursor-pointer"
            >
              <span className="font-display text-base sm:text-[17px] font-semibold text-[#071E34]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#0A5C99] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-6 pb-5 text-sm text-[#475569] leading-relaxed max-w-3xl"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
