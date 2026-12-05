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
    title: 'Native Android Performance',
    summary:
      'Built natively for Android with Jetpack Compose, delivering crisp monochrome clarity, fast startup, and smooth scrolling.',
    detail: 'Optimized background sync keeps messages timely without draining daily battery life.',
    featured: true,
  },
  {
    number: '02',
    title: 'Direct & Group Conversations',
    summary:
      'Organized one-on-one chats and group threads with clear delivery receipts and instant thread lookup.',
    detail: 'Pin active conversations and manage notifications with single-tap controls.',
  },
  {
    number: '03',
    title: 'Voice, Video & Media Sharing',
    summary:
      'Share photos, documents, and real-time voice or video calls cleanly across Wi-Fi and mobile data.',
    detail: 'Built-in WebRTC peer calling and adaptive media handling.',
  },
  {
    number: '04',
    title: 'Biometric & Passkey Security',
    summary:
      'Protect access with Android biometric unlock, passkey sign-in support, and focused privacy controls.',
    detail: 'Granular preferences tailored to modern Android permission standards.',
  },
  {
    number: '05',
    title: 'Direct Official APK Releases',
    summary:
      'Install signed W Chatting releases directly from the official release channel with verifiable SHA-256 integrity.',
    detail: 'No third-party store delays or modified repackages.',
  },
];

export const INSTALL_STEPS: InstallStep[] = [
  {
    step: 1,
    title: 'Download W-Chatting.apk',
    instruction:
      'Tap "Download for Android" above and wait for the official v1.0.0 APK package to finish saving to your phone.',
    androidTip: 'Wait until the browser download progress reaches 100% before opening.',
  },
  {
    step: 2,
    title: 'Open the downloaded APK file',
    instruction:
      'Tap "Open" on the download notification, or launch your Android Files app and tap the downloaded file inside Downloads.',
    androidTip: 'Depending on your browser, the file saves as W-Chatting.apk or W.Chatting.apk.',
  },
  {
    step: 3,
    title: 'Allow installation from this source',
    instruction:
      'If Android shows a security prompt, tap Settings, turn on "Allow from this source" for your browser or Files app, then press Back.',
    androidTip: 'This standard Android permission only applies to installing apps from that app.',
  },
  {
    step: 4,
    title: 'Tap Install and open W Chatting',
    instruction:
      'Tap "Install" to complete setup. Once finished, tap "Open" to launch W Chatting from your app drawer.',
    androidTip: 'You can delete the installer .apk file afterward to free up 68.6 MB of space.',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'why-apk',
    question: 'Why is W Chatting distributed as a direct APK download?',
    answer:
      'Direct APK distribution lets W Chatting deliver signed Android updates immediately without regional store restrictions or staggered rollout delays.',
  },
  {
    id: 'official-safety',
    question: 'How do I verify my W Chatting APK is official and unmodified?',
    answer:
      'Only download W Chatting from this official website. You can verify the downloaded file matches the published SHA-256 checksum listed in the Release Package Details card.',
  },
  {
    id: 'unknown-sources',
    question:
      'Android blocked installation with "Your phone is not allowed to install unknown apps". What should I do?',
    answer:
      'Tap "Settings" on the prompt, toggle "Allow from this source" on for your browser, press Back, and tap "Install". You can turn that toggle off again after installation.',
  },
  {
    id: 'android-versions',
    question: 'Which Android devices and OS versions are supported?',
    answer:
      'W Chatting v1.0.0 supports Android smartphones and tablets running Android 8.0 or newer. Keep at least 150 MB of free storage available before installing.',
  },
  {
    id: 'updating-app',
    question: 'Will installing a newer official APK erase my existing app data?',
    answer:
      'No. Installing a newer signed official W Chatting release over an existing official build upgrades the app in place while keeping your local settings.',
  },
];
