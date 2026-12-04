import {useState} from 'react';
import {Check, Copy, ShieldCheck, Smartphone} from 'lucide-react';
import {INSTALL_STEPS} from '../data/siteContent';
import {isApkDownloadConfigured, RELEASE_CONFIG} from '../config/release';

interface InstallGuideSectionProps {
  downloadTriggered: boolean;
}

export function InstallGuideSection({downloadTriggered}: InstallGuideSectionProps) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [copiedChecksum, setCopiedChecksum] = useState(false);

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((item) => item !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  const handleCopyChecksum = async () => {
    if (!RELEASE_CONFIG.sha256Checksum) return;
    try {
      await navigator.clipboard.writeText(RELEASE_CONFIG.sha256Checksum);
      setCopiedChecksum(true);
      setTimeout(() => setCopiedChecksum(false), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <section id="install" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-emerald-700">Installation Guide</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              How to install W Chatting on Android
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Installing the official APK takes under a minute. Tap each step below as you complete
              it on your Android phone or tablet.
            </p>

            {downloadTriggered && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-slate-800"
              >
                <div className="flex items-start gap-3">
                  <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-900">
                      {isApkDownloadConfigured
                        ? `Download started for ${RELEASE_CONFIG.apkFileName}`
                        : 'Installation guide active (APK URL placeholder mode)'}
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-600">
                      {isApkDownloadConfigured
                        ? 'Check your browser Downloads notification and follow Steps 1–4 on the right.'
                        : 'Once you configure your official APK download link, tapping Download for Android will start the file download and bring users straight to these 4 steps.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>Release Package Details</span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200/80 pb-2.5">
                  <dt className="text-slate-500">App Version</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    v{RELEASE_CONFIG.appVersion}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200/80 pb-2.5">
                  <dt className="text-slate-500">APK File Size</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {RELEASE_CONFIG.apkFileSize || 'Pending APK configuration'}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200/80 pb-2.5">
                  <dt className="text-slate-500">Minimum Android</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {RELEASE_CONFIG.minAndroid}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200/80 pb-2.5">
                  <dt className="text-slate-500">Release Date</dt>
                  <dd className="text-right font-medium text-slate-900">
                    {RELEASE_CONFIG.releaseDate}
                  </dd>
                </div>
                <div className="pt-0.5">
                  <dt className="text-slate-500">SHA-256 Checksum</dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-700">
                    <span className="truncate">
                      {RELEASE_CONFIG.sha256Checksum || 'Available when official APK is published'}
                    </span>
                    {RELEASE_CONFIG.sha256Checksum && (
                      <button
                        type="button"
                        onClick={handleCopyChecksum}
                        className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 text-xs font-sans font-medium text-emerald-700 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                        aria-label="Copy SHA-256 checksum"
                      >
                        {copiedChecksum ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="space-y-4">
              {INSTALL_STEPS.map((item) => {
                const isDone = completedSteps.includes(item.step);
                return (
                  <li key={item.step}>
                    <button
                      type="button"
                      onClick={() => toggleStep(item.step)}
                      aria-pressed={isDone}
                      className={`w-full rounded-2xl border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:p-6 ${
                        isDone
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm font-semibold tabular-nums transition-colors duration-150 ${
                            isDone
                              ? 'bg-emerald-700 text-white'
                              : 'border border-slate-300 bg-slate-50 text-slate-700'
                          }`}
                        >
                          {isDone ? <Check className="h-4 w-4" aria-hidden="true" /> : item.step}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                              {item.title}
                            </h3>
                            <span className="shrink-0 text-xs font-medium text-slate-500">
                              {isDone ? 'Completed' : 'Mark step'}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                            {item.instruction}
                          </p>
                          <p className="mt-3 text-xs font-medium text-slate-500">
                            Android tip: {item.androidTip}
                          </p>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
