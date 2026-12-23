import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  comboBookingMessage,
  combos,
  formatDuration,
  formatKes,
  whatsappUrl,
} from "@/data/services";
import {
  ClockIcon,
  GiftIcon,
  ServiceIcon,
  SparkleIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { usePersistentState } from "@/hooks/usePersistentState";
import { cn } from "@/lib/utils";

const voucherAmounts = [1000, 2500, 5000];

export function Combos() {
  const [voucherAmount, setVoucherAmount] = usePersistentState(
    "kilindini:voucher-amount",
    2500,
  );

  const voucherMessage = `Hi Kilindini Spa, I'd like to request a KES ${formatKes(voucherAmount)} gift voucher. Please tell me about the current Holiday & New Year offer (up to 20% off) and how to purchase it.`;

  return (
    <section id="combos" className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-28">
      <div className="blush-orb pointer-events-none absolute -right-32 top-12 h-96 w-96 rounded-full" />
      <div className="page-shell relative">
        <Reveal>
          <div className="max-w-3xl">
            <p className="eyebrow">Holiday & New Year edit</p>
            <h2 className="section-title mt-4">
              Signature Glow-Up Combos <span className="text-pink-700">&</span> Gift Vouchers
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              Thoughtful pairings for a bigger reset, with one-tap booking and no complicated checkout. Pick your combo and we’ll confirm the best available time on WhatsApp.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {combos.map((combo, index) => (
            <Reveal key={combo.id} delay={index * 100} className="h-full">
              <article className="combo-card group flex h-full flex-col overflow-hidden rounded-[22px] border border-zinc-950/[0.12] bg-slate-50 transition duration-500 hover:-translate-y-2 hover:border-zinc-950/25 hover:shadow-[0_24px_60px_rgba(9,9,11,0.09)]">
                <div className="flex items-start justify-between p-6 pb-0 sm:p-7 sm:pb-0">
                  <span className="inline-flex rounded-full bg-pink-700 px-3 py-1.5 text-[10px] font-extrabold tracking-[0.12em] text-white">
                    {combo.badge}
                  </span>
                  <span className="text-xs font-bold tabular-nums text-slate-300">0{index + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <ServiceIcon
                    name={combo.icon}
                    className="mb-5 h-9 w-9 text-pink-700 transition duration-500 group-hover:rotate-6 group-hover:scale-110"
                  />
                  <h3 className="text-[22px] font-bold leading-tight tracking-[-0.03em] text-zinc-950">
                    {combo.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{combo.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {combo.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <SparkleIcon className="mt-0.5 h-4 w-4 shrink-0 text-pink-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <div className="mb-5 flex items-end justify-between border-t border-zinc-950/10 pt-5">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">Combo price</p>
                        <p className="mt-1 text-3xl font-bold tabular-nums tracking-[-0.04em] text-zinc-950">
                          <span className="mr-1 text-xs font-bold tracking-normal text-slate-500">KES</span>
                          {formatKes(combo.price)}
                        </p>
                      </div>
                      <span className="mb-1 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                        <ClockIcon className="h-4 w-4" /> {formatDuration(combo.duration)}
                      </span>
                    </div>
                    <a
                      href={whatsappUrl(comboBookingMessage(combo))}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-dark w-full"
                    >
                      <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
                      Book this combo <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="voucher-banner relative mt-5 overflow-hidden rounded-[24px] bg-zinc-950 text-white">
            <div className="voucher-lines pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-40" />
            <div className="relative grid gap-7 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-pink-700 text-white sm:grid">
                  <GiftIcon className="h-7 w-7" />
                </div>
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-pink-300">
                    A gift that feels personal
                  </p>
                  <h3 className="max-w-2xl text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl">
                    Treat Someone Special — Kilindini Gift Vouchers Available Up to 20% Off
                  </h3>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-xs text-zinc-400">Choose an amount:</span>
                    {voucherAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        aria-pressed={voucherAmount === amount}
                        onClick={() => setVoucherAmount(amount)}
                        className={cn("voucher-chip", voucherAmount === amount && "voucher-chip-active")}
                      >
                        KES {formatKes(amount)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <a
                href={whatsappUrl(voucherMessage)}
                target="_blank"
                rel="noreferrer"
                className="button w-full shrink-0 bg-white text-zinc-950 hover:bg-pink-50 lg:w-auto"
              >
                Request Gift Voucher on WhatsApp <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
