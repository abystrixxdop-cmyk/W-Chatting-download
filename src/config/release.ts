export interface ScreenshotSlot {
  id: string;
  slotNumber: string;
  title: string;
  description: string;
  recommendedSize: string;
  /**
   * Leave empty to display the clearly marked placeholder frame.
   * Once you place real PNG/WebP screenshots inside /public/screenshots/,
   * set imageUrl to e.g. "/screenshots/01-conversations.png".
   */
  imageUrl: string;
}

export interface ReleaseConfig {
  appName: string;
  tagline: string;
  packageIdPlaceholder: string;
  apkDownloadUrl: string;
  apkFileName: string;
  appVersion: string;
  apkFileSize: string;
  releaseDate: string;
  minAndroid: string;
  sha256Checksum: string;
  contactEmail: string;
  officialDomainPlaceholder: string;
  screenshots: ScreenshotSlot[];
}

const rawApkUrl = (import.meta.env.VITE_APK_DOWNLOAD_URL ?? '').trim();
const rawApkSize = (import.meta.env.VITE_APK_FILE_SIZE ?? '').trim();
const rawVersion = (import.meta.env.VITE_APP_VERSION ?? '').trim();
const rawReleaseDate = (import.meta.env.VITE_RELEASE_DATE ?? '').trim();
const rawMinAndroid = (import.meta.env.VITE_MIN_ANDROID ?? '').trim();
const rawSha256 = (import.meta.env.VITE_APK_SHA256 ?? '').trim();
const rawContactEmail = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();

export const RELEASE_CONFIG: ReleaseConfig = {
  appName: 'W Chatting',
  tagline: 'Fast, clear messaging built natively for Android.',
  packageIdPlaceholder: 'Official Android Package (.apk)',
  // Configure via VITE_APK_DOWNLOAD_URL in Cloudflare Pages or replace the fallback string below
  apkDownloadUrl: rawApkUrl,
  apkFileName: `W-Chatting-v${rawVersion || '1.0.0'}.apk`,
  appVersion: rawVersion || '1.0.0',
  // Displays automatically when configured (e.g. "28.4 MB")
  apkFileSize: rawApkSize,
  releaseDate: rawReleaseDate || 'Pending official upload',
  minAndroid: rawMinAndroid || 'Android 8.0+',
  sha256Checksum: rawSha256,
  contactEmail: rawContactEmail || 'support@wchatting.example',
  officialDomainPlaceholder: 'this official W Chatting site',
  screenshots: [
    {
      id: 'conversations',
      slotNumber: '01',
      title: 'Conversations List',
      description: 'Placeholder for the main inbox and pinned chat threads screen.',
      recommendedSize: '1080 × 2400 px',
      imageUrl: '',
    },
    {
      id: 'messaging',
      slotNumber: '02',
      title: 'Direct Messaging',
      description: 'Placeholder for real-time chat bubbles, replies, and delivery receipts.',
      recommendedSize: '1080 × 2400 px',
      imageUrl: '',
    },
    {
      id: 'media',
      slotNumber: '03',
      title: 'Media & Voice Notes',
      description: 'Placeholder for photo previews, voice messages, and file attachments.',
      recommendedSize: '1080 × 2400 px',
      imageUrl: '',
    },
    {
      id: 'privacy',
      slotNumber: '04',
      title: 'Privacy & App Controls',
      description: 'Placeholder for account security, notification, and storage preferences.',
      recommendedSize: '1080 × 2400 px',
      imageUrl: '',
    },
  ],
};

export const isApkDownloadConfigured = Boolean(RELEASE_CONFIG.apkDownloadUrl);
