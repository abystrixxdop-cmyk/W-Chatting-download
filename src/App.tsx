import {useRef, useState} from 'react';
import {
  AlertCircle,
  ArrowDown,
  CheckCircle2,
  Download,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {BrandMark} from './components/BrandMark';
import {FaqSection} from './components/FaqSection';
import {FeaturesSection} from './components/FeaturesSection';
import {FooterDialogType, InfoModal} from './components/InfoModal';
import {InstallGuideSection} from './components/InstallGuideSection';
import {ScreenshotsSection} from './components/ScreenshotsSection';
import {isApkDownloadConfigured, RELEASE_CONFIG} from './config/release';

export default function App() {
  const [downloadTriggered, setDownloadTriggered] = useState(false);
  const [activeDialog, setActiveDialog] = useState<FooterDialogType>(null);
  const installSectionRef = useRef<HTMLDivElement>(null);

  const handleDownloadClick = () => {
    setDownloadTriggered(true);

    if (isApkDownloadConfigured) {
      const link = document.createElement('a');
      link.href = RELEASE_CONFIG.apkDownloadUrl;
      link.setAttribute('download', RELEASE_CONFIG.apkFileName);
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const scrollToInstallSteps = () => {
    const el = document.getElementById('install');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <BrandMark size="sm" />
            <span>{RELEASE_CONFIG.appName}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#screenshots"
              className="whitespace-nowrap shrink-0 hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
            >
              Screenshots
            </a>
            <a
              href="#features"
              className="whitespace-nowrap shrink-0 hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
            >
              Features
            </a>
            <a
              href="#install"
              className="whitespace-nowrap shrink-0 hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
            >
              Install Guide
            </a>
            <a
              href="#faq"
              className="whitespace-nowrap shrink-0 hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
            >
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={handleDownloadClick}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Download APK
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-12 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-7">
                <div className="flex items-center gap-4">
                  <BrandMark size="lg" />
                  <div>
                    <p className="text-sm font-medium text-emerald-700">Android Application</p>
                    <p className="text-lg font-bold tracking-tight text-slate-900">
                      {RELEASE_CONFIG.appName}
                    </p>
                  </div>
                </div>

                <h1 className="mt-6 text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-slate-900 text-balance">
                  {RELEASE_CONFIG.tagline}
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Download the official Android installer directly to your phone or tablet. Check
                  the current release details and follow the guided setup steps right after
                  downloading.
                </p>

                {/* Primary CTA + Post-download feedback */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={handleDownloadClick}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-emerald-700 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-emerald-800 active:bg-emerald-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    <span>Download for Android</span>
                  </button>

                  <button
                    type="button"
                    onClick={scrollToInstallSteps}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    <span>Installation Guide</span>
                    <ArrowDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </button>
                </div>

                {/* Unboxed release metadata row (Zero-Pill Discipline) */}
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-600">
                  <span className="font-mono font-medium text-slate-900 tabular-nums">
                    Version {RELEASE_CONFIG.appVersion}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">
                    {RELEASE_CONFIG.apkFileSize
                      ? `APK Size ${RELEASE_CONFIG.apkFileSize}`
                      : 'APK Size pending upload'}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{RELEASE_CONFIG.minAndroid}</span>
                </div>

                {/* Inline Post-Download Feedback Panel */}
                {downloadTriggered && (
                  <div
                    role="status"
                    className={`mt-6 rounded-2xl border p-4 sm:p-5 ${
                      isApkDownloadConfigured
                        ? 'border-emerald-200 bg-emerald-50/70'
                        : 'border-amber-200 bg-amber-50/70'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {isApkDownloadConfigured ? (
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900">
                          {isApkDownloadConfigured
                            ? `Downloading ${RELEASE_CONFIG.apkFileName}`
                            : 'APK Download Link Placeholder Active'}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-700">
                          {isApkDownloadConfigured
                            ? 'Your Android browser should begin saving the installer. Once finished, follow the 4 installation steps below.'
                            : 'No real APK URL has been configured yet. Set VITE_APK_DOWNLOAD_URL (or update src/config/release.ts) to activate live downloads.'}
                        </p>
                        <button
                          type="button"
                          onClick={scrollToInstallSteps}
                          className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-900"
                        >
                          <span>Continue to post-download installation steps</span>
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Official Release Security Notice */}
                <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div className="text-sm leading-relaxed text-slate-600">
                      <span className="font-semibold text-slate-900">
                        Official releases only:
                      </span>{' '}
                      Download W Chatting exclusively from this official website. Avoid third-party
                      APK mirrors, forwarded chat files, or modified installers to keep your
                      messages and device secure.
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Official Release Card */}
              <div className="lg:col-span-5 flex">
                <div className="flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                          <Smartphone className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h2 className="text-base font-semibold text-slate-900">
                            Official Android Package
                          </h2>
                          <p className="text-xs text-slate-500">Direct APK release summary</p>
                        </div>
                      </div>
                    </div>

                    <dl className="mt-6 space-y-4 text-sm">
                      <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3">
                        <dt className="text-slate-500">Application</dt>
                        <dd className="font-semibold text-slate-900">{RELEASE_CONFIG.appName}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3">
                        <dt className="text-slate-500">Current Version</dt>
                        <dd className="font-mono font-medium text-slate-900 tabular-nums">
                          v{RELEASE_CONFIG.appVersion}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3">
                        <dt className="text-slate-500">APK File Size</dt>
                        <dd className="font-mono font-medium text-slate-900 tabular-nums">
                          {RELEASE_CONFIG.apkFileSize || 'Shown once APK is linked'}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3">
                        <dt className="text-slate-500">Target Platform</dt>
                        <dd className="font-mono font-medium text-slate-900 tabular-nums">
                          {RELEASE_CONFIG.minAndroid}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3">
                        <dt className="text-slate-500">Release Status</dt>
                        <dd className="font-medium text-slate-900">
                          {isApkDownloadConfigured ? 'APK URL configured' : 'Placeholder URL'}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-slate-500">Published</dt>
                        <dd className="font-medium text-slate-900">{RELEASE_CONFIG.releaseDate}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                    <p className="font-semibold text-slate-800">Before installing</p>
                    <p className="mt-1">
                      Confirm you have at least 150 MB of available storage and allow your browser to
                      install apps when prompted by Android.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ScreenshotsSection />
        <FeaturesSection />
        <div ref={installSectionRef}>
          <InstallGuideSection downloadTriggered={downloadTriggered} />
        </div>
        <FaqSection />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <BrandMark size="sm" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{RELEASE_CONFIG.appName}</p>
                <p className="text-xs text-slate-500">
                  Official Android installation portal · Always verify official releases
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
              <a href="#install" className="hover:text-slate-900 whitespace-nowrap">
                Install Guide
              </a>
              <a href="#faq" className="hover:text-slate-900 whitespace-nowrap">
                FAQ
              </a>
              <button
                type="button"
                onClick={() => setActiveDialog('privacy')}
                className="hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveDialog('contact')}
                className="hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} W Chatting. Independent app distribution website. Privacy
            policy and contact details are placeholders until official links are supplied.
          </div>
        </div>
      </footer>

      <InfoModal dialog={activeDialog} onClose={() => setActiveDialog(null)} />
    </div>
  );
}
