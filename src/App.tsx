import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, MousePointer2, X } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Combos } from "@/components/Combos";
import { ServiceMenu } from "@/components/ServiceMenu";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingDrawer } from "@/components/BookingDrawer";
import { Reveal } from "@/components/Reveal";
import {
  LogoMark,
  LotusIcon,
  SparkleIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  formatKes,
  services,
  whatsappUrl,
} from "@/data/services";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useOfflineReady } from "@/hooks/useOfflineReady";

const bookingSteps = [
  {
    title: "1. Pick Your Service",
    description: "Choose one treatment or add several to your visit list.",
    icon: MousePointer2,
  },
  {
    title: "2. Tap to Send on WhatsApp",
    description: "Your service, price and preferred time arrive pre-filled.",
    icon: WhatsAppIcon,
  },
  {
    title: "3. Arrive & Get Pampered",
    description: "Come upstairs to ACK Business Park at your confirmed time.",
    icon: SparkleIcon,
  },
];

interface ToastState {
  message: string;
  visible: boolean;
}

export default function App() {
  const [selectedIds, setSelectedIds] = usePersistentState<string[]>(
    "kilindini:visit-list",
    [],
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimers = useRef<number[]>([]);
  const { status: offlineStatus, online } = useOfflineReady();

  const safeSelectedIds = Array.isArray(selectedIds) ? selectedIds : [];
  const selectedServices = useMemo(
    () => services.filter((service) => safeSelectedIds.includes(service.id)),
    [safeSelectedIds],
  );
  const selectedTotal = selectedServices.reduce((sum, service) => sum + service.price, 0);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleService = useCallback(
    (id: string) => {
      setSelectedIds((current) => {
        const safeCurrent = Array.isArray(current) ? current : [];
        return safeCurrent.includes(id)
          ? safeCurrent.filter((serviceId) => serviceId !== id)
          : [...safeCurrent, id];
      });
    },
    [setSelectedIds],
  );
  const clearServices = useCallback(() => setSelectedIds([]), [setSelectedIds]);

  const showToast = useCallback((message: string) => {
    toastTimers.current.forEach((timer) => window.clearTimeout(timer));
    toastTimers.current = [];
    setToast({ message, visible: true });
    toastTimers.current.push(
      window.setTimeout(() => {
        setToast((current) => (current ? { ...current, visible: false } : null));
      }, 2400),
      window.setTimeout(() => setToast(null), 2800),
    );
  }, []);

  useEffect(
    () => () => toastTimers.current.forEach((timer) => window.clearTimeout(timer)),
    [],
  );

  const generalBooking = whatsappUrl(
    "Hi Kilindini Spa, I'd like to book an appointment. What time is open today?",
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-zinc-950">
      <a href="#menu" className="skip-link">Skip to service menu</a>

      {/* 1 — Holiday announcement */}
      <aside className="relative z-[60] bg-zinc-950 text-white">
        <a
          href={whatsappUrl("Hi Kilindini Spa, I'd like to ask about the Holiday & New Year Glow-Up Specials and Gift Vouchers.")}
          target="_blank"
          rel="noreferrer"
          className="mx-auto flex min-h-10 w-full max-w-[1180px] items-center justify-center gap-2 px-4 py-2 text-center text-[10px] font-bold leading-4 tracking-[0.01em] transition hover:bg-white/5 sm:text-xs"
        >
          <span className="shrink-0 rounded-full bg-pink-700 px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.12em] text-white sm:text-[9px]">
            Limited season
          </span>
          <span>Holiday & New Year Glow-Up Specials + Gift Vouchers (Up to 20% Off) — Book on WhatsApp</span>
          <ArrowUpRight className="hidden h-3.5 w-3.5 shrink-0 text-pink-300 sm:block" />
        </a>
      </aside>

      {/* 2 — Sticky frosted header */}
      <header className="sticky top-0 z-50 border-b border-zinc-950/10 bg-white/85 backdrop-blur-xl">
        <div className="page-shell flex h-[72px] items-center justify-between gap-3">
          <a href="#home" className="flex min-w-0 items-center gap-2.5" aria-label="Kilindini Spa and Parlour home">
            <LogoMark className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
            <div className="min-w-0">
              <p className="truncate text-[12px] font-black tracking-[-0.02em] text-zinc-950 sm:text-[14px] sm:tracking-[0.01em]">
                KILINDINI SPA & PARLOUR
              </p>
              <p className="mt-0.5 hidden text-[8px] font-bold uppercase tracking-[0.2em] text-pink-700 sm:block">
                Nails · Spa · Salon · Barbershop
              </p>
            </div>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <a href="#combos" className="nav-link">Glow-Up Combos</a>
            <a href="#menu" className="nav-link">Services & Prices</a>
            <a href="#visit" className="nav-link">Visit Us</a>
          </nav>
          <a
            href={generalBooking}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-zinc-950 px-4 text-xs font-extrabold text-white transition hover:bg-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-200 sm:px-5"
          >
            <span className="h-2 w-2 rounded-full bg-[#25D366]" /> Book Now
            <ArrowUpRight className="hidden h-3.5 w-3.5 sm:block" />
          </a>
        </div>
      </header>

      <main>
        {/* 3 — Full-viewport interactive flow-field hero */}
        <Hero />

        {/* 4 — Signature combos and gift vouchers */}
        <Combos />

        {/* 5 — Interactive full service and price menu */}
        <ServiceMenu selectedIds={safeSelectedIds} onToggle={toggleService} />

        {/* 6 — Express booking steps */}
        <section className="border-y border-zinc-950/10 bg-white py-16 sm:py-20">
          <div className="page-shell">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="eyebrow">From scrolling to self-care</p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] text-zinc-950 sm:text-4xl">
                  How Express Booking Works
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  No account, no app and no card details. Just a clear request sent straight to reception.
                </p>
              </div>
            </Reveal>
            <div className="relative mt-9 grid gap-3 md:grid-cols-3">
              <div className="absolute left-[16%] right-[16%] top-9 hidden border-t border-dashed border-pink-200 md:block" />
              {bookingSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.title} delay={index * 110}>
                    <div className="relative flex h-full items-start gap-4 rounded-2xl border border-zinc-950/10 bg-slate-50 p-5 md:block md:p-6 md:text-center">
                      <div className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-zinc-950 text-white md:mx-auto md:h-[72px] md:w-[72px] md:rounded-full md:border-8 md:border-white">
                        <Icon className="h-5 w-5 md:h-6 md:w-6" />
                      </div>
                      <div className="md:mt-4">
                        <h3 className="text-base font-bold tracking-[-0.02em] text-zinc-950">{step.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={220}>
              <div className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-[11px] font-semibold text-pink-800">
                <LotusIcon className="h-4 w-4" /> Bring reference photos for nail art, locs, braids or a new haircut.
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 7 — Location, hours, sharing and offline readiness */}
      <SiteFooter offlineStatus={offlineStatus} online={online} onToast={showToast} />

      <BookingDrawer
        open={drawerOpen}
        services={selectedServices}
        onClose={closeDrawer}
        onRemove={toggleService}
        onClear={clearServices}
      />

      <div
        className="booking-tray fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-xl sm:bottom-5"
        data-visible={selectedServices.length > 0 && !drawerOpen}
        inert={selectedServices.length === 0 || drawerOpen}
        aria-hidden={selectedServices.length === 0 || drawerOpen}
      >
        <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-zinc-950 p-2.5 pl-4 text-white shadow-[0_18px_60px_rgba(9,9,11,0.3)] sm:rounded-full sm:pl-5">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold text-zinc-400">
              {selectedServices.length} {selectedServices.length === 1 ? "treatment" : "treatments"} selected
            </p>
            <p className="mt-0.5 truncate text-sm font-bold tabular-nums">
              KES {formatKes(selectedTotal)} <span className="font-normal text-zinc-400">estimated</span>
            </p>
          </div>
          <button
            type="button"
            onClick={clearServices}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Clear selected services"
          >
            <X size={16} />
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-pink-700 px-4 text-xs font-extrabold text-white transition hover:bg-pink-600 sm:rounded-full sm:px-5"
          >
            Review & book <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {toast && (
        <div
          className="toast fixed bottom-24 left-1/2 z-[100] flex max-w-[calc(100%-2rem)] items-center gap-2.5 rounded-full bg-zinc-950 px-5 py-3.5 text-xs font-bold text-white shadow-2xl sm:bottom-8"
          data-visible={toast.visible}
          role="status"
          aria-live="polite"
        >
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[#25D366] text-zinc-950">
            <ArrowUpRight size={12} />
          </span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
