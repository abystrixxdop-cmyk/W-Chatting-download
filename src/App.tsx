import {useState} from 'react';
import {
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
import {RELEASE_CONFIG} from './config/release';

export default function App() {
  const [downloadTriggered, setDownloadTriggered] = useState(false);
  const [activeDialog, setActiveDialog] = useState<FooterDialogType>(null);

  const handleDownloadTriggered = () => {
    setDownloadTriggered(true);
  };

  const scrollToInstallSteps = () => {
    const el = document.getElementById('install');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div id="top" className="min-h-screen bg-black text-white">
      {/* Top Bar: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[#222222] bg-black/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <BrandMark size="sm" />
            <span>{RELEASE_CONFIG.appName}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A3A3A3]"
          >
            <a
              href="#screenshots"
              className="whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Screenshots
            </a>
            <a
              href="#features"
              className="whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Features
            </a>
            <a
              href="#install"
              className="whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Install Guide
            </a>
            <a
              href="#faq"
              className="whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              FAQ
            </a>
          </nav>

          <a
            href={RELEASE_CONFIG.apkDownloadUrl}
            download={RELEASE_CONFIG.apkFileName}
            rel="noopener noreferrer"
            onClick={handleDownloadTriggered}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black transition-colors duration-150 hover:bg-neutral-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Download APK
          </a>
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
                    <p className="text-sm font-medium text-[#A3A3A3]">Official Android App</p>
                    <p className="text-xl font-bold tracking-tight text-white">
                      {RELEASE_CONFIG.appName}
                    </p>
                  </div>
                </div>

                <h1 className="mt-6 text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
                  {RELEASE_CONFIG.tagline}
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                  Download the official Android APK directly to your phone or tablet. Verify the
                  release version and follow the simple four-step setup guide right after saving.
                </p>

                {/* Primary CTA + Secondary Action */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={RELEASE_CONFIG.apkDownloadUrl}
                    download={RELEASE_CONFIG.apkFileName}
                    rel="noopener noreferrer"
                    onClick={handleDownloadTriggered}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-black transition-colors duration-150 hover:bg-neutral-200 active:bg-neutral-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Download className="h-5 w-5" aria-hidden="true" />
                    <span>Download for Android</span>
                  </a>

                  <button
                    type="button"
                    onClick={scrollToInstallSteps}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[#333333] bg-[#0A0A0A] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#141414] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Installation Guide</span>
                    <ArrowDown className="h-4 w-4 text-[#A3A3A3]" aria-hidden="true" />
                  </button>
                </div>

                {/* Unboxed release metadata row (Zero-Pill Discipline) */}
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#A3A3A3]">
                  <span className="font-mono font-medium text-white tabular-nums">
                    Version {RELEASE_CONFIG.appVersion}
                  </span>
                  <span aria-hidden="true" className="text-[#333333]">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{RELEASE_CONFIG.apkFileSize}</span>
                  <span aria-hidden="true" className="text-[#333333]">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{RELEASE_CONFIG.apkFileName}</span>
                  <span aria-hidden="true" className="text-[#333333]">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{RELEASE_CONFIG.minAndroid}</span>
                </div>

                {/* Inline Post-Download Feedback Panel */}
                {downloadTriggered && (
                  <div
                    role="status"
                    className="mt-6 rounded-2xl border border-[#333333] bg-[#141414] p-4 sm:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white">
                          Downloading {RELEASE_CONFIG.apkFileName} (v{RELEASE_CONFIG.appVersion})
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#A3A3A3]">
                          Your browser has started downloading the official APK installer. Once it
                          finishes saving, follow the four installation steps below.
                        </p>
                        <button
                          type="button"
                          onClick={scrollToInstallSteps}
                          className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-white underline underline-offset-4 hover:text-neutral-300"
                        >
                          <span>Continue to installation instructions</span>
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Official Release Security Notice */}
                <div className="mt-7 rounded-2xl border border-[#222222] bg-[#0A0A0A] p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-white"
                      aria-hidden="true"
                    />
                    <div className="text-sm leading-relaxed text-[#A3A3A3]">
                      <span className="font-semibold text-white">Official releases only:</span>{' '}
                      Download W Chatting exclusively from this official page. Avoid third-party APK
                      mirrors, forwarded files, or modified installers to keep your account and
                      device secure.
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Official Release Card */}
              <div className="lg:col-span-5 flex">
                <div className="flex w-full flex-col justify-between rounded-2xl border border-[#222222] bg-[#0A0A0A] p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#222222] pb-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#333333] bg-[#141414] text-white">
                          <Smartphone className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h2 className="text-base font-semibold text-white">
                            Official Android Package
                          </h2>
                          <p className="text-xs text-[#A3A3A3]">Direct APK release summary</p>
                        </div>
                      </div>
                    </div>

                    <dl className="mt-6 space-y-4 text-sm">
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#222222] pb-3">
                        <dt className="text-[#A3A3A3]">Application</dt>
                        <dd className="font-semibold text-white">{RELEASE_CONFIG.appName}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#222222] pb-3">
                        <dt className="text-[#A3A3A3]">Version</dt>
                        <dd className="font-mono font-medium text-white tabular-nums">
                          {RELEASE_CONFIG.appVersion}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#222222] pb-3">
                        <dt className="text-[#A3A3A3]">Package File</dt>
                        <dd className="font-mono font-medium text-white">
                          {RELEASE_CONFIG.apkFileName}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#222222] pb-3">
                        <dt className="text-[#A3A3A3]">File Size</dt>
                        <dd className="font-mono font-medium text-white tabular-nums">
                          {RELEASE_CONFIG.apkFileSize}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#222222] pb-3">
                        <dt className="text-[#A3A3A3]">Compatibility</dt>
                        <dd className="font-mono font-medium text-white tabular-nums">
                          {RELEASE_CONFIG.minAndroid}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-[#A3A3A3]">Published</dt>
                        <dd className="font-medium text-white">{RELEASE_CONFIG.releaseDate}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 rounded-xl border border-[#222222] bg-[#141414] p-4 text-xs leading-relaxed text-[#A3A3A3]">
                    <p className="font-semibold text-white">Before installing</p>
                    <p className="mt-1">
                      Confirm you have at least 150 MB of free storage and allow your browser to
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
        <InstallGuideSection downloadTriggered={downloadTriggered} />

        {/* Prominent Bottom Download Section */}
        <section id="download" className="border-t border-[#222222] bg-[#0A0A0A] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mx-auto flex justify-center">
              <BrandMark size="lg" />
            </div>
            <h2 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
              Get W Chatting for Android
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#A3A3A3]">
              Download the official v{RELEASE_CONFIG.appVersion} Android package directly and start
              messaging in minutes.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={RELEASE_CONFIG.apkDownloadUrl}
                download={RELEASE_CONFIG.apkFileName}
                rel="noopener noreferrer"
                onClick={handleDownloadTriggered}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-black transition-colors duration-150 hover:bg-neutral-200 active:bg-neutral-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>Download for Android</span>
              </a>
            </div>
            <p className="mt-4 font-mono text-xs text-[#A3A3A3] tabular-nums">
              Version {RELEASE_CONFIG.appVersion} · {RELEASE_CONFIG.apkFileSize} ·{' '}
              {RELEASE_CONFIG.minAndroid}
            </p>
          </div>
        </section>

        <FaqSection />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#222222] bg-[#0A0A0A] py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <BrandMark size="sm" />
              <div>
                <p className="text-sm font-semibold text-white">{RELEASE_CONFIG.appName}</p>
                <p className="text-xs text-[#A3A3A3]">
                  Official Android installation portal · Version {RELEASE_CONFIG.appVersion}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#A3A3A3]">
              <a href="#install" className="hover:text-white whitespace-nowrap">
                Install Guide
              </a>
              <a href="#faq" className="hover:text-white whitespace-nowrap">
                FAQ
              </a>
              <button
                type="button"
                onClick={() => setActiveDialog('privacy')}
                className="hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveDialog('contact')}
                className="hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-[#222222] pt-6 text-xs text-[#A3A3A3]">
            © {new Date().getFullYear()} W Chatting. Official Android APK distribution portal.
            Always download only official W Chatting releases.
          </div>
        </div>
      </footer>

      <InfoModal dialog={activeDialog} onClose={() => setActiveDialog(null)} />
    </div>
  );
}
