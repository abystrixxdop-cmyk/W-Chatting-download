import {useState} from 'react';
import {Image as ImageIcon} from 'lucide-react';
import {RELEASE_CONFIG, type ScreenshotSlot} from '../config/release';

function WireframeHint({id}: {id: string}) {
  if (id === 'conversations') {
    return (
      <div className="w-full space-y-2.5 px-4 pt-3" aria-hidden="true">
        <div className="h-3 w-20 rounded bg-[#262626]" />
        {[1, 2, 3, 4].map((row) => (
          <div
            key={row}
            className="flex items-center gap-2.5 rounded-xl border border-[#222222] bg-[#141414] p-2"
          >
            <div className="h-7 w-7 shrink-0 rounded-full border border-[#333333] bg-[#1F1F1F]" />
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-20 rounded bg-[#333333]" />
              <div className="h-1.5 w-28 rounded bg-[#222222]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'messaging') {
    return (
      <div className="w-full space-y-2.5 px-4 pt-3" aria-hidden="true">
        <div className="h-3 w-24 rounded bg-[#262626]" />
        <div className="w-4/5 rounded-2xl rounded-tl-sm border border-[#222222] bg-[#141414] p-2.5">
          <div className="h-2 w-full rounded bg-[#333333]" />
          <div className="mt-1.5 h-2 w-2/3 rounded bg-[#222222]" />
        </div>
        <div className="ml-auto w-3/4 rounded-2xl rounded-tr-sm bg-white p-2.5">
          <div className="h-2 w-full rounded bg-black/20" />
          <div className="mt-1.5 h-2 w-1/2 rounded bg-black/15" />
        </div>
        <div className="w-2/3 rounded-2xl rounded-tl-sm border border-[#222222] bg-[#141414] p-2.5">
          <div className="h-2 w-5/6 rounded bg-[#333333]" />
        </div>
      </div>
    );
  }

  if (id === 'media') {
    return (
      <div className="w-full space-y-2.5 px-4 pt-3" aria-hidden="true">
        <div className="h-3 w-24 rounded bg-[#262626]" />
        <div className="grid grid-cols-2 gap-2">
          <div className="aspect-square rounded-xl border border-[#222222] bg-[#141414]" />
          <div className="aspect-square rounded-xl border border-[#222222] bg-[#141414]" />
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-[#222222] bg-[#141414] p-2">
          <div className="h-5 w-5 shrink-0 rounded-full bg-white/20" />
          <div className="h-1.5 flex-1 rounded bg-[#333333]" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-2.5 px-4 pt-3" aria-hidden="true">
      <div className="h-3 w-24 rounded bg-[#262626]" />
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="flex items-center justify-between rounded-xl border border-[#222222] bg-[#141414] px-3 py-2.5"
        >
          <div className="h-2 w-24 rounded bg-[#333333]" />
          <div className="h-3.5 w-7 rounded-full bg-white/25" />
        </div>
      ))}
    </div>
  );
}

function ScreenshotFrame({slot}: {slot: ScreenshotSlot}) {
  const [imageError, setImageError] = useState(false);
  const showRealImage = Boolean(slot.imageUrl) && !imageError;

  return (
    <article className="snap-center shrink-0 w-[76vw] max-w-[272px] sm:w-auto sm:max-w-none flex flex-col">
      <div className="relative mx-auto w-full max-w-[272px] rounded-[30px] border border-[#333333] bg-[#0A0A0A] p-2.5">
        <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-[#222222]" aria-hidden="true" />
        <div className="relative aspect-[9/17] w-full overflow-hidden rounded-[22px] border border-[#222222] bg-black">
          {showRealImage ? (
            <img
              src={slot.imageUrl}
              alt={`${RELEASE_CONFIG.appName} — ${slot.title}`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col justify-between bg-black py-5">
              <div className="px-4 text-center">
                <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg border border-[#333333] bg-[#141414] text-[#A3A3A3]">
                  <ImageIcon className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="font-mono text-[11px] font-medium text-[#A3A3A3]">
                  Screenshot Placeholder {slot.slotNumber}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">{slot.title}</p>
              </div>

              <WireframeHint id={slot.id} />

              <div className="px-4 text-center">
                <p className="font-mono text-[11px] text-[#737373]">{slot.recommendedSize}</p>
                <p className="mt-1 text-[11px] text-[#A3A3A3]">
                  Replace with official app capture
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 px-1 text-center sm:text-left">
        <h3 className="text-base font-semibold text-white">
          {slot.slotNumber}. {slot.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[#A3A3A3]">{slot.description}</p>
      </div>
    </article>
  );
}

export function ScreenshotsSection() {
  return (
    <section id="screenshots" className="border-t border-[#222222] bg-[#0A0A0A] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#A3A3A3] tracking-wide">App Preview</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
            Interface preview placeholders
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">
            Styled in W Chatting&apos;s monochrome dark surface while reserving clear placeholder
            slots for official Android screenshots.
          </p>
        </div>

        <div className="mt-10 -mx-4 flex gap-5 overflow-x-auto px-4 pb-4 snap-x snap-mandatory sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {RELEASE_CONFIG.screenshots.map((slot) => (
            <ScreenshotFrame key={slot.id} slot={slot} />
          ))}
        </div>
      </div>
    </section>
  );
}
