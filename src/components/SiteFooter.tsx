import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Navigation } from "lucide-react";
import {
  ClockIcon,
  LogoMark,
  PhoneIcon,
  PinIcon,
  ShareIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "@/data/services";
import type { OfflineStatus } from "@/hooks/useOfflineReady";
import { cn } from "@/lib/utils";

interface SiteFooterProps {
  offlineStatus: OfflineStatus;
  online: boolean;
  onToast: (message: string) => void;
}

function useOpenStatus() {
  const calculate = () => {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Nairobi",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const hour = Number(parts.find((part) => part.type === "hour")?.value || 0);
      const minute = Number(parts.find((part) => part.type === "minute")?.value || 0);
      const time = hour * 60 + minute;
      return time >= 8 * 60 + 30 && time < 20 * 60 + 30;
    } catch {
      return false;
    }
  };
  const [isOpen, setIsOpen] = useState(calculate);
  useEffect(() => {
    const timer = window.setInterval(() => setIsOpen(calculate()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return isOpen;
}

const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=ACK%20Business%20Park%2C%20Kericho%20Town%2C%20Kenya";

export function SiteFooter({ offlineStatus, online, onToast }: SiteFooterProps) {
  const isOpen = useOpenStatus();

  const copyMenuLink = async () => {
    const link = `${window.location.href.split("#")[0]}#menu`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(link);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = link;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const copied = document.execCommand("copy");
        textArea.remove();
        if (!copied) throw new Error("Copy command was unavailable");
      }
      onToast("Link Copied!");
    } catch {
      onToast("Copy unavailable — please use your browser’s address bar");
    }
  };

  const offlineLabel = !online
    ? offlineStatus === "ready"
      ? "You’re offline · Saved menu available"
      : "You’re offline · Selections saved on device"
    : offlineStatus === "ready"
      ? "Offline ready · Menu saved"
      : offlineStatus === "device"
        ? "On-device save active"
        : "Preparing offline menu…";

  return (
    <footer id="visit" className="scroll-mt-24 bg-slate-50 pb-28 pt-20 sm:pb-12 sm:pt-24">
      <div className="page-shell">
        <div className="overflow-hidden rounded-[26px] border border-zinc-950/[0.12] bg-white shadow-[0_24px_80px_rgba(9,9,11,0.06)]">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            <div className="p-6 sm:p-9 lg:p-11">
              <p className="eyebrow">Come as you are</p>
              <h2 className="section-title mt-4 !text-3xl sm:!text-4xl">Location, Hours & Quick Share</h2>
              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pink-100 text-pink-700">
                    <PinIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-950">2nd Floor, ACK Business Park</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">Above Think Twice, Kericho Town, Kenya</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pink-100 text-pink-700">
                    <ClockIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-zinc-950">Daily 8:30 AM – 8:30 PM</p>
                      <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-bold", isOpen ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600")}>
                        <span className={cn("h-1.5 w-1.5 rounded-full", isOpen ? "bg-emerald-500" : "bg-slate-400")} />
                        {isOpen ? "Open now" : "Closed now"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">Appointments and walk-in enquiries are welcome.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
                <a href={directionsUrl} target="_blank" rel="noreferrer" className="button button-dark sm:col-span-2">
                  <Navigation size={17} /> Get Directions on Google Maps <ArrowUpRight size={16} />
                </a>
                <a href={`tel:${PHONE_TEL}`} className="button button-outline">
                  <PhoneIcon className="h-[18px] w-[18px]" /> Call Reception ({PHONE_DISPLAY})
                </a>
                <button type="button" onClick={copyMenuLink} className="button button-outline">
                  <ShareIcon className="h-[18px] w-[18px]" /> Share Menu Link
                </button>
              </div>
              <p className="mt-4 text-[11px] leading-5 text-slate-400">
                Directions open Google Maps. Sharing copies this menu link to your clipboard.
              </p>
            </div>

            <div className="relative min-h-[330px] overflow-hidden border-t border-zinc-950/10 bg-zinc-950 p-6 text-white sm:p-9 lg:border-l lg:border-t-0">
              <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 500 430" fill="none" aria-hidden="true">
                <path d="M-40 330C80 290 104 190 220 210c122 22 150-88 320-120" stroke="#3F3F46" strokeWidth="28" />
                <path d="M-40 330C80 290 104 190 220 210c122 22 150-88 320-120" stroke="#71717A" strokeWidth="1.5" strokeDasharray="8 10" />
                <path d="M90-30c40 100 28 172 96 234 55 51 48 137 80 254M400-20c-58 102-32 188-74 258-39 65-12 130-30 220" stroke="#3F3F46" strokeWidth="14" />
                <path d="M90-30c40 100 28 172 96 234 55 51 48 137 80 254M400-20c-58 102-32 188-74 258-39 65-12 130-30 220" stroke="#52525B" strokeWidth="1" strokeDasharray="6 9" />
                <g fill="#27272A"><rect x="28" y="62" width="76" height="52" rx="6" /><rect x="255" y="42" width="80" height="62" rx="6" /><rect x="358" y="272" width="94" height="66" rx="6" /><rect x="62" y="350" width="88" height="46" rx="6" /></g>
              </svg>
              <div className="relative flex h-full min-h-[280px] flex-col justify-between">
                <div className="flex items-center justify-between">
                  <LogoMark className="h-12 w-12" />
                  <span className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-300">Kericho Town</span>
                </div>
                <div className="my-7 flex justify-center">
                  <div className="map-marker relative grid h-20 w-20 place-items-center rounded-full border border-pink-300/30 bg-pink-700/15">
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-pink-700 shadow-[0_0_40px_rgba(219,39,119,0.5)]">
                      <PinIcon className="h-6 w-6" />
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/45 p-5 backdrop-blur-md">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-pink-300">Find us upstairs</p>
                  <p className="mt-2 text-xl font-bold tracking-[-0.03em]">ACK Business Park · 2nd Floor</p>
                  <p className="mt-1.5 text-sm text-zinc-400">Above Think Twice</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-zinc-950/10 bg-slate-50 px-6 py-5 sm:px-9 lg:flex-row lg:items-center lg:justify-between lg:px-11">
            <div className="flex items-center gap-3" title="Offline pages require a secure connection. Your booking selections are also stored locally on this device.">
              <span className={cn("grid h-8 w-8 place-items-center rounded-full", offlineStatus === "ready" ? "bg-emerald-50 text-emerald-600" : "bg-slate-200 text-slate-600")}>
                {offlineStatus === "ready" ? <Check size={15} /> : <span className="offline-pulse h-2 w-2 rounded-full bg-current" />}
              </span>
              <div>
                <p className="text-xs font-bold text-zinc-950">{offlineLabel}</p>
                <p className="mt-0.5 text-[10px] text-slate-500">Your visit list and preferences stay on this device.</p>
              </div>
            </div>
            <a
              href={whatsappUrl("Hi Kilindini Spa, I have a question about your services and availability.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-extrabold text-zinc-950 transition hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4" /> Ask reception a question <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 px-1 pb-2 pt-7 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kilindini Nail Parlour, Spa & Barbershop.</p>
          <div className="flex gap-5 font-semibold">
            <a href="#combos" className="transition hover:text-pink-700">Combos</a>
            <a href="#menu" className="transition hover:text-pink-700">Services</a>
            <a href="#home" className="transition hover:text-pink-700">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
