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
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-medium text-emerald-700">
              {dialog === 'privacy' ? 'Legal Placeholder' : 'Support Placeholder'}
            </p>
            <h2 id="info-modal-title" className="mt-1 text-xl font-bold text-slate-900">
              {dialog === 'privacy' ? 'Privacy Policy (Placeholder)' : 'Contact W Chatting (Placeholder)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {dialog === 'privacy' ? (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              This static download website does not operate user accounts, chat servers, or
              tracking databases. It serves solely as an informational distribution page for the W
              Chatting Android application.
            </p>
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-700">
              Placeholder notice: Replace this section with your official W Chatting privacy policy
              text or link to your organization&apos;s legal policy URL before public launch.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              For official APK release inquiries, broken download links, or security verification
              questions, use your official support channel below:
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs font-medium text-slate-500">Official Support Email (Placeholder)</p>
              <a
                href={`mailto:${RELEASE_CONFIG.contactEmail}`}
                className="mt-1 inline-block font-mono text-sm font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
              >
                {RELEASE_CONFIG.contactEmail}
              </a>
              <p className="mt-2 text-xs text-slate-500">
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
            className="min-h-[44px] rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
