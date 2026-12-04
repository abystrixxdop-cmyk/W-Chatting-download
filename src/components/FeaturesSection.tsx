import {APP_FEATURES} from '../data/siteContent';

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-emerald-700">Android Capabilities</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Built for everyday messaging on Android
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Designed around fast startup, dependable message delivery, and clean Android controls
            without unnecessary bloat.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {APP_FEATURES.map((feature) => (
            <article
              key={feature.number}
              className={`rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 ${
                feature.featured ? 'md:col-span-2 lg:col-span-2 bg-white' : ''
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-sm font-medium text-emerald-700 tabular-nums">
                  {feature.number}.
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-slate-600">{feature.summary}</p>
              <p className="mt-4 border-t border-slate-100 pt-3 text-sm text-slate-500">
                {feature.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
