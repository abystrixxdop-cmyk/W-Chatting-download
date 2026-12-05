import {useEffect} from 'react';
import {X} from 'lucide-react';
import {RELEASE_CONFIG} from '../config/release';

export type FooterDialogType = 'privacy' | 'contact' | null;

interface InfoModalProps {
  dialog: FooterDialogType;
  onClose: () => void;
}

export function InfoModal({dialog, onClose}: InfoModalProps) {
  useEffect(() => {
    if (!dialog) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dialog, onClose]);

  if (!dialog) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-4 backdrop-blur-xs sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#333333] bg-[#0A0A0A] p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#222222] pb-4">
          <div>
            <p className="text-xs font-medium text-[#A3A3A3]">
              {dialog === 'privacy' ? 'Legal Placeholder' : 'Support Placeholder'}
            </p>
            <h2 id="info-modal-title" className="mt-1 text-xl font-bold text-white">
              {dialog === 'privacy'
                ? 'Privacy Policy (Placeholder)'
                : 'Contact W Chatting (Placeholder)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#333333] bg-[#141414] text-[#A3A3A3] hover:bg-[#1F1F1F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {dialog === 'privacy' ? (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A3A3A3]">
            <p>
              This static download website does not operate user accounts, chat servers, or
              tracking databases. It serves solely as the official distribution page for the W
              Chatting Android application.
            </p>
            <p className="rounded-xl border border-[#222222] bg-[#141414] p-3.5 text-neutral-300">
              Placeholder notice: Replace this section with your official W Chatting privacy policy
              text or link to your organization&apos;s legal policy URL before public launch.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#A3A3A3]">
            <p>
              For official APK release inquiries, broken download links, or security verification
              questions, reach out via your official support channel:
            </p>
            <div className="rounded-xl border border-[#222222] bg-[#141414] p-3.5">
              <p className="text-xs font-medium text-[#A3A3A3]">
                Official Support Email (Placeholder)
              </p>
              <a
                href={`mailto:${RELEASE_CONFIG.contactEmail}`}
                className="mt-1 inline-block font-mono text-sm font-medium text-white underline underline-offset-4 hover:text-neutral-300"
              >
                {RELEASE_CONFIG.contactEmail}
              </a>
              <p className="mt-2 text-xs text-[#A3A3A3]">
                Configure via <span className="font-mono">VITE_CONTACT_EMAIL</span> or{' '}
                <span className="font-mono">src/config/release.ts</span>.
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
