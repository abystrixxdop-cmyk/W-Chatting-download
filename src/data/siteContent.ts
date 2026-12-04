export interface AppFeature {
  number: string;
  title: string;
  summary: string;
  detail: string;
  featured?: boolean;
}

export interface InstallStep {
  step: number;
  title: string;
  instruction: string;
  androidTip: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const APP_FEATURES: AppFeature[] = [
  {
    number: '01',
    title: 'Native Android Responsiveness',
    summary: 'Built for smooth scrolling, fast cold starts, and low battery overhead across Android phones and tablets.',
    detail: 'Optimized background sync keeps messages timely without draining daily battery life.',
    featured: true,
  },
  {
    number: '02',
    title: 'Direct & Group Conversations',
    summary: 'Organized one-on-one chats and group threads with clear delivery indicators and instant search.',
    detail: 'Pin active conversations and mute noisy threads with a single tap.',
  },
  {
    number: '03',
    title: 'Media, Voice & File Sharing',
    summary: 'Send photos, short voice notes, and everyday documents without losing clarity.',
    detail: 'Adaptive compression keeps uploads reliable on cellular data.',
  },
  {
    number: '04',
    title: 'Focused Privacy Controls',
    summary: 'Manage read receipts, active sessions, and notification previews directly inside app settings.',
    detail: 'Granular controls designed around everyday Android permission standards.',
  },
  {
    number: '05',
    title: 'Direct Official APK Releases',
    summary: 'Install signed updates directly from the official W Chatting release portal with transparent version numbers.',
    detail: 'No third-party store delays or modified repackages.',
  },
];

export const INSTALL_STEPS: InstallStep[] = [
  {
    step: 1,
    title: 'Download the official APK',
    instruction:
      'Tap "Download for Android" at the top of this page and wait for the W Chatting .apk package to finish saving to your device.',
    androidTip: 'Confirm the file finishes completely before tapping Open.',
  },
  {
    step: 2,
    title: 'Open the downloaded file',
    instruction:
      'Tap the "Open" prompt in your browser download bar, or open your Android Files app and look inside the Downloads folder.',
    androidTip: 'Chrome, Samsung Internet, and Firefox all show completed files in the Downloads menu.',
  },
  {
    step: 3,
    title: 'Allow installation from this source',
    instruction:
      'If Android displays a security prompt for your browser or file manager, tap Settings and turn on "Allow from this source", then return.',
    androidTip: 'This standard Android permission only applies to installing apps from that browser.',
  },
  {
    step: 4,
    title: 'Confirm Install and launch',
    instruction:
      'Tap "Install" when Android asks for confirmation. Once finished, tap "Open" to launch W Chatting from your home screen or app drawer.',
    androidTip: 'You can safely delete the downloaded .apk file afterward to free up storage.',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'why-apk',
    question: 'Why is W Chatting offered as a direct APK download?',
    answer:
      'Direct APK distribution lets W Chatting deliver signed Android updates immediately without regional store restrictions or staggered rollout delays.',
  },
  {
    id: 'official-safety',
    question: 'How do I make sure my W Chatting APK is authentic and safe?',
    answer:
      'Always download W Chatting exclusively from this official release page. Never install APK files shared through random file-hosting mirrors, forwarded chat links, or unofficial app directories, and verify the SHA-256 checksum when listed.',
  },
  {
    id: 'unknown-sources',
    question: 'Android blocked the APK with "For your security, your phone is not allowed to install unknown apps". What should I do?',
    answer:
      'This is a built-in Android check for any app installed outside a preinstalled store. Tap "Settings" on the prompt, toggle "Allow from this source" on for your browser, press Back, and tap "Install". You can toggle the permission back off once installation completes.',
  },
  {
    id: 'android-versions',
    question: 'Which Android devices and OS versions are supported?',
    answer:
      'W Chatting is designed for Android smartphones and tablets running Android 8.0 (Oreo) or newer. Make sure you have at least 150 MB of free storage space before installing.',
  },
  {
    id: 'updating-app',
    question: 'Will updating via a newer APK erase my existing app data?',
    answer:
      'No. Installing an official signed W Chatting update over an existing official installation upgrades the app in place while preserving your local settings and signed-in state. Never install unsigned or modified builds over an official version.',
  },
];
