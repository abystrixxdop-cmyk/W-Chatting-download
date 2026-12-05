import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {FAQ_ITEMS} from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="border-t border-[#222222] bg-black py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-[#A3A3A3] tracking-wide">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
            Installing and updating W Chatting
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">
            Common answers about Android APK permissions, release verification, and device support.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#222222] rounded-2xl border border-[#222222] bg-[#0A0A0A]">
          {FAQ_ITEMS.map((entry) => {
            const isOpen = openId === entry.id;
            const panelId = `faq-panel-${entry.id}`;
            return (
              <div key={entry.id} className="px-5 sm:px-6">
                <button
                  type="button"
                  onClick={() => handleToggle(entry.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-white hover:text-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{entry.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#A3A3A3] transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-5 pr-8 text-sm leading-relaxed text-[#A3A3A3] sm:text-base"
                  >
                    {entry.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
