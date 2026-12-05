export interface ScreenshotSlot {
  id: 'conversations' | 'messaging' | 'calls' | 'settings';
  slotNumber: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface ReleaseConfig {
  appName: string;
  tagline: string;
  apkDownloadUrl: string;
  apkFileName: string;
  appVersion: string;
  apkFileSize: string;
  releaseDate: string;
  minAndroid: string;
  sha256Checksum: string;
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

export const RELEASE_CONFIG: ReleaseConfig = {
  appName: 'W Chatting',
  tagline: 'Fast, private messaging built natively for Android.',
  apkDownloadUrl: rawApkUrl,
  apkFileName: 'W-Chatting.apk',
  appVersion: rawVersion,
  apkFileSize: rawApkSize,
  releaseDate: rawReleaseDate,
  minAndroid: rawMinAndroid,
  sha256Checksum: rawSha256,
  screenshots: [
    {
      id: 'conversations',
      slotNumber: '01',
      title: 'Chats & Groups',
      description: 'Clean dark inbox with instant thread search, unread counters, and group switching.',
    },
    {
      id: 'messaging',
      slotNumber: '02',
      title: 'Direct Messaging',
      description: 'High-contrast conversation bubbles with delivery receipts and quick media replies.',
    },
    {
      id: 'calls',
      slotNumber: '03',
      title: 'Voice & Video Calls',
      description: 'Integrated peer-to-peer calling controls and organized recent call logs.',
    },
    {
      id: 'settings',
      slotNumber: '04',
      title: 'Profile & Security',
      description: 'Manage Dark Mode, notifications, privacy preferences, and biometric lock.',
    },
  ],
};

export const isApkDownloadConfigured = Boolean(RELEASE_CONFIG.apkDownloadUrl);
