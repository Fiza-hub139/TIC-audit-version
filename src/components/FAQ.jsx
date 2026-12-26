// src/components/FAQ.jsx

import { useId, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const VARIANT_STYLES = {
  default: {
    section: 'text-[#3F4143]',
    card: 'bg-[#FFFFFF] border border-[#12658F]/15 shadow-sm hover:border-[#12658F]/35',
    cardOpen: 'border-[#12658F] shadow-md',
    trigger: 'text-[#3F4143] hover:text-[#12658F]',
    iconWrap: 'bg-[#F5F9F8] text-[#12658F]',
    iconWrapOpen: 'bg-[#12658F] text-[#FFFFFF]',
    answerBorder: 'border-t border-[#F5F9F8]',
    answerText: 'text-[#3F4143]',
    badge: 'bg-[#F5F9F8] text-[#12658F] border border-[#12658F]/20',
  },
  subtle: {
    section: 'bg-white/30 text-[#3F4143]',
    card: 'bg-[#FFFFFF] border border-[#159879]/15 shadow-sm hover:border-[#159879]/40',
    cardOpen: 'border-[#159879] shadow-md',
    trigger: 'text-[#3F4143] hover:text-[#159879]',
    iconWrap: 'bg-[#F5F9F8] text-[#159879]',
    iconWrapOpen: 'bg-[#159879] text-[#FFFFFF]',
    answerBorder: 'border-t border-[#F5F9F8]',
    answerText: 'text-[#3F4143]',
    badge: 'bg-[#FFFFFF] text-[#159879] border border-[#159879]/25',
  },
  accent: {
    section: 'text-[#3F4143]',
    card: 'bg-[#F5F9F8] border border-[#12658F]/20 shadow-sm hover:border-[#159879]/50',
    cardOpen: 'bg-[#FFFFFF] border-[#159879] shadow-md',
    trigger: 'text-[#3F4143] hover:text-[#12658F]',
    iconWrap: 'bg-[#FFFFFF] text-[#12658F]',
    iconWrapOpen: 'bg-[#159879] text-[#FFFFFF]',
    answerBorder: 'border-t border-[#12658F]/10',
    answerText: 'text-[#3F4143]',
    badge: 'bg-[#12658F]/10 text-[#12658F] border border-[#12658F]/20',
  },
};

function getItemKey(item, index) {
  if (item && item.id !== undefined && item.id !== null) {
    return String(item.id);
  }
  if (item && typeof item.question === 'string' && item.question.trim()) {
    return `${index}-${item.question.trim()}`;
  }
  return String(index);
}

export default function FAQ({
  title = 'Frequently Asked Questions',
  subtitle = '',
  faqs = [],
  allowMultiple = false,
  className = '',
  variant = 'default',
}) {
  const [openKeys, setOpenKeys] = useState([]);
  const baseId = useId();

  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.default;
  const headingId = `${baseId}-faq-heading`;

  const handleToggle = (itemKey) => {
    setOpenKeys((prevKeys) => {
      const isOpen = prevKeys.includes(itemKey);

      if (allowMultiple) {
        return isOpen
          ? prevKeys.filter((key) => key !== itemKey)
          : [...prevKeys, itemKey];
      }

      return isOpen ? [] : [itemKey];
    });
  };

  if (!Array.isArray(faqs) || faqs.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby={title ? headingId : undefined}
      className={`w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 ${styles.section} ${className}`.trim()}
    >
      <div className="mx-auto max-w-4xl">
        {(title || subtitle) && (
          <header className="mb-8 sm:mb-10 text-center">
            {title ? (
              <h2
                id={headingId}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#12658F]"
              >
                {title}
              </h2>
            ) : null}
            <div
              className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#159879]"
              aria-hidden="true"
            />
            {subtitle ? (
              <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#3F4143]">
                {subtitle}
              </p>
            ) : null}
          </header>
        )}

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((item, index) => {
            const itemKey = getItemKey(item, index);
            const isOpen = openKeys.includes(itemKey);
            const triggerId = `${baseId}-trigger-${index}`;
            const panelId = `${baseId}-panel-${index}`;

            return (
              <article
                key={itemKey}
                className={`rounded-2xl transition-all duration-200 overflow-hidden ${styles.card} ${
                  isOpen ? styles.cardOpen : ''
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(itemKey)}
                    className={`group flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left font-semibold text-base sm:text-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#12658F] cursor-pointer ${styles.trigger}`}
                  >
                    <span className="flex items-start sm:items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${styles.badge}`}
                        aria-hidden="true"
                      >
                        Q
                      </span>
                      <span className="leading-snug">{item.question}</span>
                    </span>

                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                        isOpen ? styles.iconWrapOpen : styles.iconWrap
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  inert={!isOpen}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`px-5 pb-5 pt-4 sm:px-6 sm:pb-6 text-sm sm:text-base leading-relaxed ${styles.answerBorder} ${styles.answerText}`}
                    >
                      {item.answer}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}