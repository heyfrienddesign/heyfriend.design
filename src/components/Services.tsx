import { SERVICES } from "@/lib/content";
import { QuoteButton } from "@/components/QuoteButton";

export function Services() {
  return (
    <section id="services" className="section-anchor border-b-2 border-ink bg-paper-deep">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
              02 / Services
            </p>
            <h2 className="display mt-3 text-5xl sm:text-6xl">What we make</h2>
          </div>
          <p className="max-w-md text-base leading-7 text-ink-soft">
            Branding, product design, and screen printing — the holy trinity,
            handled by the same shop.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col border-2 border-ink bg-paper p-6 print-shadow"
            >
              <p className="display text-4xl text-orange">{service.number}</p>
              <h3 className="mt-4 text-2xl font-semibold leading-tight">
                {service.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-ink-soft">
                {service.blurb}
              </p>
              <ul className="mt-5 flex-1 space-y-2 text-sm leading-6">
                {service.deliverables.map((item) => (
                  <li key={item} className="border-t border-ink/20 pt-2">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <QuoteButton
                  className="w-full"
                  services={service.quoteServices}
                  variant="ghost"
                >
                  Quote this service →
                </QuoteButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
