import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import FlowFieldBackground from "@/components/ui/flow-field-background";
import {
  ClockIcon,
  LogoMark,
  LotusIcon,
  NailIcon,
  PhoneIcon,
  ShearsIcon,
  SparkleIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "@/data/services";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isMobile = useMediaQuery("(max-width: 767px)");

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || reducedMotion) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height * 0.82, 1)));
      hero.style.setProperty("--hero-scale", String(1 + progress * 0.17));
      hero.style.setProperty("--hero-shift", `${progress * 72}px`);
      hero.style.setProperty("--hero-content-y", `${progress * -54}px`);
      hero.style.setProperty("--hero-content-opacity", String(1 - progress * 0.82));
      hero.style.setProperty("--hero-clip", `${progress * 16}%`);
      hero.style.setProperty("--mark-rotate", `${progress * 34}deg`);
      hero.style.setProperty("--chip-a-x", `${progress * 100}px`);
      hero.style.setProperty("--chip-a-y", `${progress * 82}px`);
      hero.style.setProperty("--chip-b-x", `${progress * -110}px`);
      hero.style.setProperty("--chip-b-y", `${progress * -68}px`);
      hero.style.setProperty("--chip-c-x", `${progress * 72}px`);
      hero.style.setProperty("--chip-c-y", `${progress * -92}px`);
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  const generalBooking = whatsappUrl(
    "Hi Kilindini Spa, I'd like to book an appointment. What time is open today?",
  );

  return (
    <section ref={heroRef} id="home" className="hero relative min-h-[calc(100svh-72px)] bg-black">
      <div className="hero-scene absolute inset-0 overflow-hidden">
        <div className="hero-canvas absolute -inset-[8%]">
          {!reducedMotion && (
            <FlowFieldBackground
              color="#f472b6"
              trailOpacity={0.11}
              particleCount={isMobile ? 300 : 680}
              speed={0.72}
              className="h-full w-full"
            />
          )}
          {reducedMotion && <div className="absolute inset-0 bg-zinc-950" />}
        </div>
        <div className="hero-vignette absolute inset-0" />
      </div>

      <div className="page-shell relative z-10 grid min-h-[calc(100svh-72px)] gap-5 py-5 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-10 lg:py-10">
        <div className="hero-panel hero-content relative overflow-hidden rounded-[26px] border border-white/60 bg-white p-6 shadow-[0_30px_100px_rgba(0,0,0,0.28)] sm:p-9 lg:p-11 xl:p-12">
          <div className="hero-panel-glow pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full" />
          <div className="relative">
            <div className="hero-mask">
              <p className="hero-rise inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-pink-700 [animation-delay:80ms]">
                <SparkleIcon className="h-3.5 w-3.5" /> Kericho · Your complete glow-up address
              </p>
            </div>
            <h1 className="mt-5 text-[clamp(2.45rem,7.5vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-zinc-950">
              <span className="hero-mask block pb-1">
                <span className="hero-rise block [animation-delay:160ms]">Flawless Nails.</span>
              </span>
              <span className="hero-mask block pb-1">
                <span className="hero-rise block text-pink-700 [animation-delay:240ms]">Rejuvenating Spa.</span>
              </span>
              <span className="hero-mask block pb-1">
                <span className="hero-rise block [animation-delay:320ms]">Hair, Locs & Sharp Cuts.</span>
              </span>
            </h1>
            <div className="hero-mask mt-5">
              <p className="hero-rise max-w-2xl text-[15px] leading-7 text-slate-600 [animation-delay:400ms] sm:text-base">
                Kericho&apos;s complete nail parlour, spa, salon, and barbershop at ACK Business Park (2nd Floor, above Think Twice). Pick your treatment below to reserve your slot on WhatsApp.
              </p>
            </div>

            <div className="hero-cta mt-6 grid gap-2.5 sm:grid-cols-2">
              <a href={generalBooking} target="_blank" rel="noreferrer" className="button button-dark min-h-[52px] w-full">
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> Book on WhatsApp <ArrowUpRight size={17} />
              </a>
              <a href={`tel:${PHONE_TEL}`} className="button button-outline min-h-[52px] w-full">
                <PhoneIcon className="h-[18px] w-[18px]" /> Tap to Call ({PHONE_DISPLAY})
              </a>
            </div>

            <div className="hero-trust mt-6 border-t border-zinc-950/10 pt-4">
              <p className="text-[11px] font-semibold leading-5 text-slate-500 sm:text-xs">
                ACK Business Park, 2nd Floor <span className="mx-1.5 text-pink-700">•</span> Open Daily 8:30AM – 8:30PM <span className="mx-1.5 text-pink-700">•</span> Nails, Spa, Salon & Barber
              </p>
              <p className="mt-2 text-[11px] text-slate-400">No online payment. Reception confirms your time in chat.</p>
            </div>
          </div>
        </div>

        <div className="hero-art hero-content relative mx-auto hidden h-[540px] w-full max-w-[500px] lg:block" aria-hidden="true">
          <div className="hero-orbit absolute left-1/2 top-1/2 h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-pink-200/30" />
          <div className="absolute left-1/2 top-1/2 grid h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/20 backdrop-blur-sm">
            <div className="hero-mark text-center">
              <LogoMark className="mx-auto h-32 w-32 drop-shadow-[0_20px_40px_rgba(219,39,119,0.3)]" />
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.34em] text-pink-200">Care in every detail</p>
            </div>
          </div>

          <div className="hero-chip hero-chip-a absolute left-0 top-[9%] flex w-48 items-center gap-3 rounded-2xl border border-white/15 bg-zinc-950/70 p-4 text-white shadow-2xl backdrop-blur-lg">
            <NailIcon className="h-7 w-7 text-pink-300" />
            <div><p className="text-xs font-bold">Nails & Pedicure</p><p className="mt-1 text-[10px] text-zinc-400">From KES 50</p></div>
          </div>
          <div className="hero-chip hero-chip-b absolute bottom-[17%] right-0 flex w-48 items-center gap-3 rounded-2xl border border-white/15 bg-zinc-950/70 p-4 text-white shadow-2xl backdrop-blur-lg">
            <LotusIcon className="h-7 w-7 text-pink-300" />
            <div><p className="text-xs font-bold">Spa & Facials</p><p className="mt-1 text-[10px] text-zinc-400">From KES 1,200</p></div>
          </div>
          <div className="hero-chip hero-chip-c absolute bottom-[2%] left-[4%] flex w-48 items-center gap-3 rounded-2xl border border-white/15 bg-zinc-950/70 p-4 text-white shadow-2xl backdrop-blur-lg">
            <ShearsIcon className="h-7 w-7 text-pink-300" />
            <div><p className="text-xs font-bold">Salon & Barber</p><p className="mt-1 text-[10px] text-zinc-400">From KES 400</p></div>
          </div>
          <div className="absolute right-[3%] top-[3%] flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
            <ClockIcon className="h-4 w-4" /> Open daily
          </div>
        </div>

        <a href="#combos" className="hero-content mx-auto flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70 transition hover:border-pink-300 hover:text-white lg:absolute lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2">
          Explore the menu <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}
