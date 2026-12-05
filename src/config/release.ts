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
  screenshots: ScreenshotSlot[];
}

const DEFAULT_APK_URL =
  'https://github.com/abystrixxdop-cmyk/W-Chatting-download/releases/download/1.0.0/W.Chatting.apk';
const DEFAULT_SHA256 =
  '8d2523970f09dbb26df18a54f25bf5600306017e45847063d742de7e89fe0279';

const rawApkUrl = (import.meta.env.VITE_APK_DOWNLOAD_URL ?? '').trim() || DEFAULT_APK_URL;
const rawApkSize = (import.meta.env.VITE_APK_FILE_SIZE ?? '').trim() || '68.6 MB';
const rawVersion = (import.meta.env.VITE_APP_VERSION ?? '').trim() || '1.0.0';
const rawReleaseDate = (import.meta.env.VITE_RELEASE_DATE ?? '').trim() || 'December 2026';
const rawMinAndroid = (import.meta.env.VITE_MIN_ANDROID ?? '').trim() || 'Android 8.0+';
const rawSha256 = (import.meta.env.VITE_APK_SHA256 ?? '').trim() || DEFAULT_SHA256;
const rawContactEmail =
  (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim() || 'support@wchatting.example';

export const RELEASE_CONFIG: ReleaseConfig = {
  appName: 'W Chatting',
  tagline: 'Fast, private messaging built natively for Android.',
  packageIdPlaceholder: 'Official Android Package (.apk)',
  apkDownloadUrl: rawApkUrl,
  apkFileName: 'W-Chatting.apk',
  appVersion: rawVersion,
  apkFileSize: rawApkSize,
  releaseDate: rawReleaseDate,
  minAndroid: rawMinAndroid,
  sha256Checksum: rawSha256,
  contactEmail: rawContactEmail,
  screenshots: [
    {
      id: 'conversations',
      slotNumber: '01',
      title: 'Conversations List',
      description: 'Placeholder for the main inbox, pinned threads, and instant search screen.',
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
      title: 'Media & Voice Calling',
      description: 'Placeholder for media sharing, voice messages, and WebRTC calls.',
      recommendedSize: '1080 × 2400 px',
      imageUrl: '',
    },
    {
      id: 'privacy',
      slotNumber: '04',
      title: 'Privacy & App Controls',
      description: 'Placeholder for biometric lock, passkey, and theme settings.',
      recommendedSize: '1080 × 2400 px',
      imageUrl: '',
    },
  ],
};

export const isApkDownloadConfigured = Boolean(RELEASE_CONFIG.apkDownloadUrl);
