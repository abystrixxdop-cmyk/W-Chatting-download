import {useState} from 'react';
import {
  ArrowLeft,
  Bell,
  CheckCheck,
  Lock,
  MessageSquare,
  Mic,
  Moon,
  Paperclip,
  Phone,
  PhoneCall,
  PhoneOff,
  Plus,
  Search,
  Send,
  Settings,
  Shield,
  Users,
  Video,
  Volume2,
  Wifi,
} from 'lucide-react';
import {RELEASE_CONFIG, type ScreenshotSlot} from '../config/release';

function AndroidStatusBar() {
  return (
    <div
      className="flex items-center justify-between px-4 pt-2.5 pb-1.5 text-[10px] font-medium text-[#A3A3A3]"
      aria-hidden="true"
    >
      <span className="font-mono tabular-nums text-white">9:41</span>
      <div className="flex items-center gap-1.5">
        <Wifi className="h-3 w-3 text-white" />
        <div className="flex items-center gap-0.5">
          <div className="h-2.5 w-4 rounded-[2px] border border-white/60 p-[1px]">
            <div className="h-full w-3/4 bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

function AppBottomNav({active}: {active: 'chats' | 'groups' | 'calls' | 'settings'}) {
  const items: Array<{id: 'chats' | 'groups' | 'calls' | 'settings'; label: string; icon: typeof MessageSquare}> = [
    {id: 'chats', label: 'Chats', icon: MessageSquare},
    {id: 'groups', label: 'Groups', icon: Users},
    {id: 'calls', label: 'Calls', icon: Phone},
    {id: 'settings', label: 'Profile', icon: Settings},
  ];

  return (
    <div
      className="grid grid-cols-4 border-t border-[#222222] bg-[#0A0A0A] px-1 py-2"
      aria-hidden="true"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <div key={item.id} className="flex flex-col items-center gap-0.5">
            <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-[#737373]'}`} />
            <span className={`text-[9px] font-medium ${isActive ? 'text-white' : 'text-[#737373]'}`}>
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function ChatsScreenPreview() {
  const rows = [
    {initials: 'AM', name: 'Aarav Mehta', msg: 'Sent the build notes for review', time: '09:38', unread: '2'},
    {initials: 'DS', name: 'Design Sync', msg: 'You: Pushing v1.0.0 update today', time: '09:14', unread: ''},
    {initials: 'RK', name: 'Riya Kapoor', msg: 'Call me once you are free', time: 'Yesterday', unread: '1'},
    {initials: 'KT', name: 'Karan Tiwari', msg: 'Looks super clean on dark mode', time: 'Yesterday', unread: ''},
    {initials: 'PR', name: 'Product Group', msg: '5 new messages in thread', time: 'Mon', unread: ''},
  ];

  return (
    <div className="flex h-full flex-col justify-between bg-black text-white select-none" aria-hidden="true">
      <div>
        <AndroidStatusBar />
        <div className="flex items-center justify-between px-3.5 pt-1 pb-2.5">
          <div className="flex items-center gap-2">
            <img
              src="/w-chatting-logo.png"
              alt=""
              className="h-5 w-5 rounded border border-[#333333] object-cover"
            />
            <span className="text-sm font-bold tracking-tight text-white">W Chatting</span>
          </div>
          <div className="flex items-center gap-2 text-[#A3A3A3]">
            <Search className="h-3.5 w-3.5" />
            <Plus className="h-4 w-4 text-white" />
          </div>
        </div>

        <div className="mx-3.5 mb-2.5 grid grid-cols-2 rounded-lg border border-[#222222] bg-[#0A0A0A] p-0.5 text-[10px] font-semibold">
          <div className="rounded-md bg-white py-1 text-center text-black">Chats</div>
          <div className="py-1 text-center text-[#A3A3A3]">Groups</div>
        </div>

        <div className="divide-y divide-[#1A1A1A] px-3.5">
          {rows.map((row) => (
            <div key={row.name} className="flex items-center gap-2.5 py-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#333333] bg-[#141414] text-[10px] font-bold text-white">
                {row.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[11px] font-semibold text-white">{row.name}</p>
                  <span className="shrink-0 font-mono text-[9px] text-[#737373] tabular-nums">
                    {row.time}
                  </span>
                </div>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <p className="truncate text-[10px] text-[#A3A3A3]">{row.msg}</p>
                  {row.unread && (
                    <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 font-mono text-[9px] font-bold text-black">
                      {row.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AppBottomNav active="chats" />
    </div>
  );
}

function MessagingScreenPreview() {
  return (
    <div className="flex h-full flex-col justify-between bg-black text-white select-none" aria-hidden="true">
      <div>
        <AndroidStatusBar />
        <div className="flex items-center justify-between border-b border-[#222222] bg-[#0A0A0A] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <ArrowLeft className="h-3.5 w-3.5 text-[#A3A3A3]" />
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#333333] bg-[#141414] text-[9px] font-bold text-white">
              AM
            </div>
            <div>
              <p className="text-[11px] font-semibold leading-tight text-white">Aarav Mehta</p>
              <p className="text-[9px] text-[#A3A3A3]">Online</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 text-[#A3A3A3]">
            <Phone className="h-3.5 w-3.5" />
            <Video className="h-3.5 w-3.5" />
          </div>
        </div>

        <div className="space-y-2.5 px-3 py-3.5">
          <div className="text-center font-mono text-[9px] text-[#737373]">Today</div>

          <div className="max-w-[82%] rounded-2xl rounded-tl-sm border border-[#222222] bg-[#141414] px-3 py-2">
            <p className="text-[10.5px] leading-snug text-white">
              Hey! Did you test the new Android release build?
            </p>
            <p className="mt-1 text-right font-mono text-[8.5px] text-[#737373]">09:34</p>
          </div>

          <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-white px-3 py-2 text-black">
            <p className="text-[10.5px] leading-snug font-medium">
              Yes, installed W-Chatting.apk just now. Startup is instant.
            </p>
            <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[8.5px] text-neutral-600">
              <span>09:36</span>
              <CheckCheck className="h-2.5 w-2.5" />
            </div>
          </div>

          <div className="max-w-[80%] rounded-2xl rounded-tl-sm border border-[#222222] bg-[#141414] px-3 py-2">
            <p className="text-[10.5px] leading-snug text-white">
              Awesome. Let&apos;s jump on a quick voice call in 5 mins.
            </p>
            <p className="mt-1 text-right font-mono text-[8.5px] text-[#737373]">09:38</p>
          </div>

          <div className="ml-auto max-w-[68%] rounded-2xl rounded-tr-sm bg-white px-3 py-2 text-black">
            <p className="text-[10.5px] leading-snug font-medium">Sounds good, ready.</p>
            <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[8.5px] text-neutral-600">
              <span>09:39</span>
              <CheckCheck className="h-2.5 w-2.5" />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#222222] bg-[#0A0A0A] px-2.5 py-2">
        <div className="flex items-center gap-2 rounded-full border border-[#333333] bg-[#141414] px-3 py-1.5">
          <Paperclip className="h-3.5 w-3.5 text-[#A3A3A3]" />
          <span className="flex-1 text-[10px] text-[#737373]">Message...</span>
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-black">
            <Send className="h-2.5 w-2.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CallsScreenPreview() {
  const recents = [
    {initials: 'RK', name: 'Riya Kapoor', detail: 'Voice Call · 06:42', time: '08:50'},
    {initials: 'AM', name: 'Aarav Mehta', detail: 'Video Call · 12:15', time: 'Yesterday'},
    {initials: 'DS', name: 'Design Sync', detail: 'Group Call · 18:04', time: 'Mon'},
  ];

  return (
    <div className="flex h-full flex-col justify-between bg-black text-white select-none" aria-hidden="true">
      <div>
        <AndroidStatusBar />
        <div className="px-3.5 pt-1 pb-2.5">
          <p className="text-sm font-bold tracking-tight text-white">Calls</p>
        </div>

        <div className="mx-3.5 rounded-2xl border border-[#333333] bg-[#141414] p-3.5 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#333333] bg-black text-xs font-bold text-white">
            AM
          </div>
          <p className="mt-2 text-xs font-semibold text-white">Aarav Mehta</p>
          <p className="mt-0.5 font-mono text-[10px] text-[#A3A3A3] tabular-nums">
            Voice Call · 04:18
          </p>

          <div className="mt-3.5 flex items-center justify-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#333333] bg-[#1F1F1F] text-white">
              <Mic className="h-3 w-3" />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#333333] bg-[#1F1F1F] text-white">
              <Volume2 className="h-3 w-3" />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#333333] bg-[#1F1F1F] text-white">
              <Video className="h-3 w-3" />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white">
              <PhoneOff className="h-3 w-3" />
            </div>
          </div>
        </div>

        <p className="mt-4 px-3.5 text-[10px] font-semibold text-[#A3A3A3]">Recent</p>
        <div className="mt-1 divide-y divide-[#1A1A1A] px-3.5">
          {recents.map((item) => (
            <div key={item.name} className="flex items-center justify-between gap-2 py-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#333333] bg-[#0A0A0A] text-[9px] font-bold text-white">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-white">{item.name}</p>
                  <p className="truncate text-[9.5px] text-[#A3A3A3]">{item.detail}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="font-mono text-[9px] text-[#737373]">{item.time}</span>
                <PhoneCall className="h-3 w-3 text-[#A3A3A3]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <AppBottomNav active="calls" />
    </div>
  );
}

function SettingsScreenPreview() {
  const rows = [
    {label: 'Notifications', sub: 'Messages, groups, calls', icon: Bell, toggle: false},
    {label: 'Privacy', sub: 'Read receipts & visibility', icon: Shield, toggle: false},
    {label: 'Security & Biometric', sub: 'Fingerprint & passkey', icon: Lock, toggle: false},
    {label: 'Dark Mode', sub: 'Pure black theme', icon: Moon, toggle: true},
  ];

  return (
    <div className="flex h-full flex-col justify-between bg-black text-white select-none" aria-hidden="true">
      <div>
        <AndroidStatusBar />
        <div className="px-3.5 pt-1 pb-2.5">
          <p className="text-sm font-bold tracking-tight text-white">Profile & Settings</p>
        </div>

        <div className="mx-3.5 flex items-center gap-3 rounded-2xl border border-[#222222] bg-[#141414] p-3">
          <img
            src="/w-chatting-logo-round.png"
            alt=""
            className="h-10 w-10 rounded-full border border-[#333333] object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">W Chatting User</p>
            <p className="truncate font-mono text-[9.5px] text-[#A3A3A3]">
              v{RELEASE_CONFIG.appVersion} · Active
            </p>
          </div>
        </div>

        <div className="mx-3.5 mt-3.5 divide-y divide-[#222222] rounded-2xl border border-[#222222] bg-[#0A0A0A]">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <div key={row.label} className="flex items-center justify-between gap-2.5 px-3 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#333333] bg-[#141414] text-white">
                    <Icon className="h-3 w-3" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[10.5px] font-semibold text-white">{row.label}</p>
                    <p className="truncate text-[9px] text-[#A3A3A3]">{row.sub}</p>
                  </div>
                </div>
                {row.toggle && (
                  <div className="flex h-4 w-7 shrink-0 items-center justify-end rounded-full bg-white p-0.5">
                    <div className="h-3 w-3 rounded-full bg-black" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <AppBottomNav active="settings" />
    </div>
  );
}

function ScreenshotFrame({slot}: {slot: ScreenshotSlot}) {
  const [imageError, setImageError] = useState(false);
  const showRealImage = Boolean(slot.imageUrl) && !imageError;

  const renderBuiltInScreen = () => {
    switch (slot.id) {
      case 'conversations':
        return <ChatsScreenPreview />;
      case 'messaging':
        return <MessagingScreenPreview />;
      case 'calls':
        return <CallsScreenPreview />;
      case 'settings':
        return <SettingsScreenPreview />;
    }
  };

  return (
    <article className="snap-center shrink-0 w-[76vw] max-w-[272px] sm:w-auto sm:max-w-none flex flex-col">
      <div className="relative mx-auto w-full max-w-[272px] rounded-[30px] border border-[#333333] bg-[#0A0A0A] p-2.5">
        <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-[#222222]" aria-hidden="true" />
        <div className="relative aspect-[9/17] w-full overflow-hidden rounded-[22px] border border-[#222222] bg-black">
          {showRealImage ? (
            <img
              src={slot.imageUrl}
              alt={`${RELEASE_CONFIG.appName} — ${slot.title}`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            renderBuiltInScreen()
          )}
        </div>
      </div>

      <div className="mt-4 px-1 text-center sm:text-left">
        <h3 className="text-base font-semibold text-white">
          {slot.slotNumber}. {slot.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[#A3A3A3]">{slot.description}</p>
      </div>
    </article>
  );
}

export function ScreenshotsSection() {
  return (
    <section id="screenshots" className="border-t border-[#222222] bg-[#0A0A0A] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#A3A3A3] tracking-wide">App Preview</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
            Inside W Chatting on Android
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">
            Explore the core screens of W Chatting—chats, direct messaging, voice and video calling,
            and profile security controls.
          </p>
        </div>

        <div className="mt-10 -mx-4 flex gap-5 overflow-x-auto px-4 pb-4 snap-x snap-mandatory sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {RELEASE_CONFIG.screenshots.map((slot) => (
            <ScreenshotFrame key={slot.id} slot={slot} />
          ))}
        </div>
      </div>
    </section>
  );
}
