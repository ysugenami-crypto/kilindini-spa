import { useEffect, useMemo, useRef } from "react";
import { ArrowUpRight, CalendarDays, Trash2, X } from "lucide-react";
import type { Service } from "@/data/services";
import {
  formatDuration,
  formatKes,
  whatsappUrl,
} from "@/data/services";
import { ClockIcon, LotusIcon, WhatsAppIcon } from "@/components/icons";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface BookingDrawerProps {
  open: boolean;
  services: Service[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

const timeOptions = [
  "First available",
  "Morning · 8:30–11",
  "Midday · 11–2",
  "Afternoon · 2–5",
  "Evening · 5–8:30",
];

function localDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function BookingDrawer({
  open,
  services,
  onClose,
  onRemove,
  onClear,
}: BookingDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [name, setName] = usePersistentState("kilindini:guest-name", "");
  const [date, setDate] = usePersistentState("kilindini:preferred-date", "");
  const [time, setTime] = usePersistentState(
    "kilindini:preferred-time",
    "First available",
  );
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const total = useMemo(
    () => services.reduce((sum, service) => sum + service.price, 0),
    [services],
  );
  const duration = useMemo(
    () => services.reduce((sum, service) => sum + service.duration, 0),
    [services],
  );

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, [tabindex="0"]',
        ),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  const preferredDate = date
    ? new Intl.DateTimeFormat("en-KE", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(`${date}T12:00:00`))
    : "First available date";

  const message = `Hi Kilindini Spa, I'd like to plan a visit.${
    name.trim() ? `\nName: ${name.trim()}` : ""
  }\n\nServices:\n${services
    .map(
      (service) =>
        `• ${service.name} — KES ${formatKes(service.price)} (${service.duration} mins)`,
    )
    .join(
      "\n",
    )}\n\nEstimated total: KES ${formatKes(total)}\nApprox. treatment time: ${formatDuration(duration)}\nPreferred date: ${preferredDate}\nPreferred time: ${time}\n\nPlease confirm what is available. Thank you.`;

  const browseServices = () => {
    onClose();
    window.setTimeout(() => {
      document.getElementById("menu")?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }, 250);
  };

  return (
    <div
      className="drawer-root fixed inset-0 z-[80]"
      data-open={open}
      aria-hidden={!open}
      inert={!open}
    >
      <button
        type="button"
        aria-label="Close booking panel"
        className="drawer-backdrop absolute inset-0 h-full w-full cursor-default bg-zinc-950/45 backdrop-blur-[3px]"
        onClick={onClose}
        tabIndex={-1}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="drawer-panel absolute bottom-0 right-0 flex max-h-[92svh] w-full flex-col overflow-hidden border border-zinc-950/10 bg-white shadow-2xl sm:max-h-[94svh] sm:w-[30rem] sm:rounded-l-[28px] sm:rounded-tr-none"
      >
        <div className="flex items-start justify-between border-b border-zinc-950/10 px-5 py-5 sm:px-7">
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-pink-700">
              Your Kilindini visit
            </p>
            <h2 id="booking-title" className="text-2xl font-bold tracking-[-0.03em] text-zinc-950">
              Plan it in one message.
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="icon-button -mr-2 -mt-1"
            aria-label="Close booking panel"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-scroll flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
          {services.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-950/20 bg-slate-50 px-6 text-center">
              <LotusIcon className="mb-4 h-10 w-10 text-pink-700" />
              <h3 className="font-bold text-zinc-950">Your visit list is empty</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">
                Add treatments from the full menu, then send one tidy booking request.
              </p>
              <button type="button" onClick={browseServices} className="button button-dark mt-5">
                Browse services <ArrowUpRight size={16} />
              </button>
            </div>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  {services.length} {services.length === 1 ? "treatment" : "treatments"}
                </p>
                <button
                  type="button"
                  onClick={onClear}
                  className="text-xs font-semibold text-slate-500 underline decoration-zinc-300 underline-offset-4 transition hover:text-pink-700"
                >
                  Clear list
                </button>
              </div>
              <ul className="space-y-2.5">
                {services.map((service) => (
                  <li
                    key={service.id}
                    className="flex items-center gap-3 rounded-xl border border-zinc-950/10 bg-slate-50 p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-zinc-950">{service.name}</p>
                      <p className="mt-1 text-xs tabular-nums text-slate-500">
                        {service.duration} mins · KES {formatKes(service.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-slate-400 transition hover:bg-pink-50 hover:text-pink-700"
                      onClick={() => onRemove(service.id)}
                      aria-label={`Remove ${service.name}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="my-5 flex items-center justify-between border-y border-zinc-950/10 py-4">
                <div>
                  <p className="text-xs text-slate-500">Estimated total</p>
                  <p className="mt-1 text-xs text-slate-500">
                    <ClockIcon className="mr-1 inline h-3.5 w-3.5" />
                    {formatDuration(duration)} approx.
                  </p>
                </div>
                <p className="text-2xl font-bold tabular-nums tracking-[-0.03em] text-zinc-950">
                  <span className="mr-1 text-xs font-semibold tracking-normal text-slate-500">KES</span>
                  {formatKes(total)}
                </p>
              </div>

              <div className="space-y-4">
                <label className="block">
                  <span className="form-label">Your name <span>(optional)</span></span>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="form-input"
                    placeholder="How should we address you?"
                    autoComplete="name"
                    maxLength={60}
                  />
                </label>
                <label className="block">
                  <span className="form-label">Preferred date</span>
                  <span className="relative block">
                    <CalendarDays
                      size={17}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="date"
                      value={date}
                      min={localDateString(new Date())}
                      onChange={(event) => setDate(event.target.value)}
                      className="form-input pl-10"
                    />
                  </span>
                </label>
                <fieldset>
                  <legend className="form-label mb-2">Preferred time</legend>
                  <div className="flex flex-wrap gap-2">
                    {timeOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setTime(option)}
                        aria-pressed={time === option}
                        className={cn("time-chip", time === option && "time-chip-active")}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            </>
          )}
        </div>

        {services.length > 0 && (
          <div className="border-t border-zinc-950/10 bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-7">
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noreferrer"
              className="button button-whatsapp w-full"
            >
              <WhatsAppIcon className="h-5 w-5" /> Send booking on WhatsApp
              <ArrowUpRight size={17} />
            </a>
            <p className="mt-3 text-center text-[11px] leading-4 text-slate-500">
              No payment is taken here. Reception confirms your time in chat. Nail art is priced per nail.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
