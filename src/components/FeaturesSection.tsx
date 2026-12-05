import {APP_FEATURES} from '../data/siteContent';

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-[#222222] bg-black py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#A3A3A3] tracking-wide">Android Capabilities</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
            Built for everyday messaging on Android
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">
            High-contrast clarity, fast message delivery, and focused security controls without
            visual clutter.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {APP_FEATURES.map((feature) => (
            <article
              key={feature.number}
              className={`rounded-2xl border border-[#222222] bg-[#0A0A0A] p-6 sm:p-7 transition-colors duration-150 hover:border-[#333333] hover:bg-[#141414] ${
                feature.featured ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-sm font-medium text-[#A3A3A3] tabular-nums">
                  {feature.number}.
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-white sm:text-xl">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#A3A3A3]">{feature.summary}</p>
              <p className="mt-4 border-t border-[#222222] pt-3 text-sm text-[#A3A3A3]">
                {feature.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
