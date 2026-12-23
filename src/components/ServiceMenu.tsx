import { useMemo, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Plus, Search, X } from "lucide-react";
import {
  categories,
  formatKes,
  serviceBookingMessage,
  services,
  whatsappUrl,
  type CategoryFilter,
} from "@/data/services";
import { ClockIcon, ServiceIcon, WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type SortOption = "menu" | "price-low" | "price-high" | "duration";

interface ServiceMenuProps {
  selectedIds: string[];
  onToggle: (id: string) => void;
}

const categoryDescriptions: Record<CategoryFilter, string> = {
  all: "Sixteen ways to leave feeling more like yourself. Choose one, or add several to plan a single visit.",
  nails: "From precise everyday care to sculpted extensions and tiny, hand-finished details.",
  spa: "Skin rituals, restorative bodywork and professional waxing in a calm treatment setting.",
  hair: "Protective styles, loc care and wig styling, with your reference and hair needs confirmed in chat.",
  barber: "Sharp fades, clean razor finishes and considered colour without the wait-and-guess.",
};

export function ServiceMenu({ selectedIds, onToggle }: ServiceMenuProps) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("menu");

  const visibleServices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = services.filter((service) => {
      const inCategory = category === "all" || service.category === category;
      const inSearch =
        !normalizedQuery ||
        `${service.name} ${service.description} ${service.detail}`
          .toLowerCase()
          .includes(normalizedQuery);
      return inCategory && inSearch;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "duration") return a.duration - b.duration;
      return services.indexOf(a) - services.indexOf(b);
    });
  }, [category, query, sort]);

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
    setSort("menu");
  };

  return (
    <section id="menu" className="scroll-mt-24 bg-slate-50 py-20 sm:py-28">
      <div className="page-shell">
        <Reveal>
          <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="eyebrow">The complete menu · 16 services</p>
              <h2 className="section-title mt-4 max-w-xl">
                Full Service <span className="text-pink-700">&</span> Price Menu
              </h2>
            </div>
            <div className="lg:pb-1">
              <p className="max-w-xl text-base leading-7 text-slate-600">
                {categoryDescriptions[category]}
              </p>
              <p className="mt-3 text-xs font-semibold text-slate-500">
                Transparent KES pricing · Direct WhatsApp booking · No online payment
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="sticky top-[73px] z-30 -mx-4 mt-9 border-y border-zinc-950/10 bg-slate-50/95 px-4 py-3 backdrop-blur-xl sm:top-[81px] sm:mx-0 sm:mt-11 sm:rounded-2xl sm:border sm:px-3">
            <div className="filter-scroll flex gap-2 overflow-x-auto pb-1" aria-label="Filter services by category">
              {categories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={category === item.id}
                  onClick={() => setCategory(item.id)}
                  className={cn("filter-pill", category === item.id && "filter-pill-active")}
                >
                  <span className="sm:hidden">{item.shortLabel}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-[1fr_auto] gap-2">
              <label className="relative block">
                <span className="sr-only">Search the service menu</span>
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="h-11 w-full rounded-xl border border-zinc-950/10 bg-white pl-10 pr-10 text-sm text-zinc-950 outline-none transition placeholder:text-slate-400 focus:border-pink-600 focus:ring-4 focus:ring-pink-100"
                  placeholder="Search gel, locs, facial…"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-zinc-950"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </label>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="h-11 max-w-28 rounded-xl border border-zinc-950/10 bg-white px-3 text-xs font-semibold text-zinc-950 outline-none transition focus:border-pink-600 focus:ring-4 focus:ring-pink-100 sm:max-w-none sm:px-4"
                aria-label="Sort services"
              >
                <option value="menu">Menu order</option>
                <option value="price-low">Price: low first</option>
                <option value="price-high">Price: high first</option>
                <option value="duration">Shortest first</option>
              </select>
            </div>
          </div>
        </Reveal>

        <div className="mb-4 mt-6 flex items-center justify-between" aria-live="polite">
          <p className="text-xs font-semibold text-slate-500">
            Showing <span className="text-zinc-950">{visibleServices.length}</span> of {services.length} services
          </p>
          {(category !== "all" || query || sort !== "menu") && (
            <button type="button" onClick={resetFilters} className="text-xs font-bold text-pink-700 hover:underline">
              Reset filters
            </button>
          )}
        </div>

        {visibleServices.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2">
            {visibleServices.map((service, index) => {
              const selected = selectedIds.includes(service.id);
              const categoryLabel = categories.find((item) => item.id === service.category)?.label;
              return (
                <article
                  key={`${category}-${sort}-${query}-${service.id}`}
                  className="menu-card group relative flex h-full flex-col rounded-2xl border border-zinc-950/[0.12] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-zinc-950/25 hover:shadow-[0_18px_45px_rgba(9,9,11,0.07)] sm:p-6"
                  data-selected={selected}
                  style={{ "--card-delay": `${Math.min(index, 7) * 45}ms` } as CSSProperties}
                >
                  <div className="flex items-start gap-4">
                    <div className="service-icon grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-pink-50 text-pink-700 transition group-hover:bg-pink-100">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                        {categoryLabel}
                      </p>
                      <h3 className="text-[17px] font-bold leading-snug tracking-[-0.02em] text-zinc-950">
                        {service.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggle(service.id)}
                      className={cn("add-button", selected && "add-button-active")}
                      aria-label={selected ? `Remove ${service.name} from visit` : `Add ${service.name} to visit`}
                      aria-pressed={selected}
                      title={selected ? "Remove from visit" : "Add to visit"}
                    >
                      {selected ? <Check size={17} /> : <Plus size={17} />}
                    </button>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">{service.description}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-400">{service.detail}</p>
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-zinc-950/[0.08] pt-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                        <ClockIcon className="h-3.5 w-3.5" /> {service.duration} mins
                      </span>
                      <p className="mt-2 text-2xl font-bold tabular-nums tracking-[-0.03em] text-zinc-950">
                        <span className="mr-1 text-[11px] font-bold tracking-normal text-slate-500">KES</span>
                        {formatKes(service.price)}
                      </p>
                    </div>
                    <a
                      href={whatsappUrl(serviceBookingMessage(service))}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => {
                        try {
                          window.localStorage.setItem("kilindini:last-service", service.id);
                        } catch {
                          // Direct WhatsApp booking does not depend on storage.
                        }
                      }}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-zinc-950 px-4 text-xs font-bold text-white transition hover:bg-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-200"
                    >
                      <WhatsAppIcon className="h-4 w-4" /> Select & DM <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-950/20 bg-white px-6 py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-pink-700" />
            <h3 className="mt-4 text-xl font-bold tracking-tight text-zinc-950">No treatments found</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
              Try a broader search such as “gel” or “massage”, or return to the complete menu.
            </p>
            <button type="button" onClick={resetFilters} className="button button-dark mt-6">
              Show all services
            </button>
          </div>
        )}

        <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-5 text-slate-500">
          Prices are in Kenyan Shillings. Custom nail art is KES 50 per nail. Timing can vary with hair length, design detail and your consultation; reception will confirm your appointment in WhatsApp.
        </p>
      </div>
    </section>
  );
}
