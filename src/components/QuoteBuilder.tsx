"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  ARTWORK_OPTIONS,
  BUDGET_OPTIONS,
  CONTACT_EMAIL,
  GARMENT_OPTIONS,
  QUANTITY_OPTIONS,
  QUOTE_SERVICES,
  SCOPE_OPTIONS,
  TIMELINE_OPTIONS,
  type ServiceId,
} from "@/lib/content";
import {
  EMPTY_QUOTE,
  buildMailtoHref,
  formatQuoteSummary,
  validateQuote,
  type QuoteErrors,
  type QuotePayload,
} from "@/lib/quote";
import { QUOTE_EVENT, type QuoteIntentDetail } from "@/lib/quote-intent";

function Pill({
  selected,
  children,
  onClick,
}: {
  selected: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`border-2 border-ink px-3 py-2 text-sm font-semibold ${
        selected ? "bg-ink text-paper" : "bg-paper hover:bg-orange"
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function toggleValue<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function QuoteBuilder() {
  const [form, setForm] = useState<QuotePayload>(EMPTY_QUOTE);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [result, setResult] = useState<{ summary: string; mailto: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const wantsPrint = form.services.includes("screen-printing");
  const wantsPopup = form.services.includes("live-popup");
  const wantsDesign =
    form.services.includes("branding") || form.services.includes("product-web");

  useEffect(() => {
    const onIntent = (event: Event) => {
      const detail = (event as CustomEvent<QuoteIntentDetail>).detail;
      if (!detail?.services?.length) return;
      setForm((current) => ({
        ...current,
        services: [...new Set([...current.services, ...detail.services!])],
      }));
      setResult(null);
    };

    window.addEventListener(QUOTE_EVENT, onIntent);
    return () => window.removeEventListener(QUOTE_EVENT, onIntent);
  }, []);

  const summaryPreview = useMemo(() => formatQuoteSummary(form), [form]);

  function update<K extends keyof QuotePayload>(key: K, value: QuotePayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined, form: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateQuote(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.services) {
        document.getElementById("quote-services")?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      } else if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      return;
    }

    setResult({
      summary: formatQuoteSummary(form),
      mailto: buildMailtoHref(form),
    });
    setCopied(false);
    requestAnimationFrame(() => {
      document.getElementById("quote-confirmation")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  async function copySummary() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="quote" className="section-anchor bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">
          05 / Free quote
        </p>
        <h2 className="display mt-3 max-w-3xl text-5xl sm:text-6xl">
          Tell us what you are making
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-paper/80">
          Two minutes, no giant brief. Pick the work, add the useful details,
          and we will send back scope and rough pricing.
        </p>

        {result ? (
          <div
            id="quote-confirmation"
            className="section-anchor mt-10 border-2 border-paper bg-paper p-6 text-ink sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
              Quote ready
            </p>
            <h3 className="mt-2 text-3xl font-semibold">Here is your summary</h3>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-soft">
              Copy it, or open a pre-filled email to {CONTACT_EMAIL}. Nothing
              gets sent until you hit send in your mail app.
            </p>
            <pre className="mt-6 overflow-x-auto whitespace-pre-wrap border-2 border-ink bg-paper-deep p-4 text-sm leading-6">
              {result.summary}
            </pre>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="border-2 border-ink bg-ink px-5 py-3 text-sm font-semibold uppercase tracking-wide text-paper hover:bg-orange hover:text-ink"
                onClick={copySummary}
              >
                {copied ? "Copied" : "Copy Summary"}
              </button>
              <a
                href={result.mailto}
                className="inline-flex items-center justify-center border-2 border-ink bg-orange px-5 py-3 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-paper"
              >
                Email {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                className="border-2 border-ink px-5 py-3 text-sm font-semibold uppercase tracking-wide hover:bg-ink hover:text-paper"
                onClick={() => {
                  setResult(null);
                  setForm(EMPTY_QUOTE);
                }}
              >
                Start another
              </button>
            </div>
          </div>
        ) : (
          <form className="mt-10 space-y-8 border-2 border-paper bg-paper p-5 text-ink sm:p-8" onSubmit={onSubmit} noValidate>
            <fieldset id="quote-services">
              <legend className="text-lg font-semibold">1. What are we making?</legend>
              <p className="mt-1 text-sm text-ink-soft">Pick as many as you need.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {QUOTE_SERVICES.map((service) => (
                  <Pill
                    key={service.id}
                    selected={form.services.includes(service.id)}
                    onClick={() =>
                      update("services", toggleValue(form.services, service.id as ServiceId))
                    }
                  >
                    {service.label}
                  </Pill>
                ))}
              </div>
              {errors.services ? (
                <p className="mt-2 text-sm font-medium text-red" role="alert">
                  {errors.services}
                </p>
              ) : null}
            </fieldset>

            {wantsPrint ? (
              <fieldset className="space-y-5 border-t-2 border-ink pt-6">
                <legend className="text-lg font-semibold">Screen printing details</legend>
                <div>
                  <p className="text-sm font-semibold">Estimated quantity</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {QUANTITY_OPTIONS.map((option) => (
                      <Pill
                        key={option}
                        selected={form.quantity === option}
                        onClick={() => update("quantity", form.quantity === option ? "" : option)}
                      >
                        {option}
                      </Pill>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold">Garment type</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {GARMENT_OPTIONS.map((option) => (
                      <Pill
                        key={option}
                        selected={form.garments.includes(option)}
                        onClick={() => update("garments", toggleValue(form.garments, option))}
                      >
                        {option}
                      </Pill>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold">Artwork status</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {ARTWORK_OPTIONS.map((option) => (
                      <Pill
                        key={option}
                        selected={form.artwork === option}
                        onClick={() => update("artwork", form.artwork === option ? "" : option)}
                      >
                        {option}
                      </Pill>
                    ))}
                  </div>
                </div>
              </fieldset>
            ) : null}

            {wantsPopup ? (
              <fieldset className="grid gap-4 border-t-2 border-ink pt-6 sm:grid-cols-2">
                <legend className="text-lg font-semibold sm:col-span-2">Live pop-up details</legend>
                <label className="block text-sm font-semibold">
                  Target event date
                  <input
                    type="date"
                    value={form.eventDate}
                    onChange={(event) => update("eventDate", event.target.value)}
                    className="mt-2 w-full border-2 border-ink bg-paper px-3 py-3 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  City / venue
                  <input
                    type="text"
                    value={form.eventLocation}
                    onChange={(event) => update("eventLocation", event.target.value)}
                    placeholder="San Clemente, the shop, a market…"
                    className="mt-2 w-full border-2 border-ink bg-paper px-3 py-3 font-normal"
                  />
                </label>
              </fieldset>
            ) : null}

            {wantsDesign ? (
              <fieldset className="border-t-2 border-ink pt-6">
                <legend className="text-lg font-semibold">Brand or product scope</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SCOPE_OPTIONS.map((option) => (
                    <Pill
                      key={option}
                      selected={form.scope === option}
                      onClick={() => update("scope", form.scope === option ? "" : option)}
                    >
                      {option}
                    </Pill>
                  ))}
                </div>
              </fieldset>
            ) : null}

            <fieldset className="grid gap-6 border-t-2 border-ink pt-6 sm:grid-cols-2">
              <div>
                <legend className="text-lg font-semibold">Timeline</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TIMELINE_OPTIONS.map((option) => (
                    <Pill
                      key={option}
                      selected={form.timeline === option}
                      onClick={() => update("timeline", form.timeline === option ? "" : option)}
                    >
                      {option}
                    </Pill>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-lg font-semibold">Budget range</p>
                <p className="mt-1 text-sm text-ink-soft">Optional, but it helps us aim.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BUDGET_OPTIONS.map((option) => (
                    <Pill
                      key={option}
                      selected={form.budget === option}
                      onClick={() => update("budget", form.budget === option ? "" : option)}
                    >
                      {option}
                    </Pill>
                  ))}
                </div>
              </div>
            </fieldset>

            <fieldset className="grid gap-4 border-t-2 border-ink pt-6 sm:grid-cols-2">
              <legend className="text-lg font-semibold sm:col-span-2">2. How do we reach you?</legend>
              <label className="block text-sm font-semibold">
                Name
                <input
                  ref={nameRef}
                  type="text"
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  className={`mt-2 w-full border-2 bg-paper px-3 py-3 font-normal ${
                    errors.name ? "border-red" : "border-ink"
                  }`}
                />
                {errors.name ? (
                  <span className="mt-1 block font-medium text-red" role="alert">
                    {errors.name}
                  </span>
                ) : null}
              </label>
              <label className="block text-sm font-semibold">
                Email
                <input
                  ref={emailRef}
                  type="email"
                  value={form.email}
                  onChange={(event) => update("email", event.target.value)}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  className={`mt-2 w-full border-2 bg-paper px-3 py-3 font-normal ${
                    errors.email ? "border-red" : "border-ink"
                  }`}
                />
                {errors.email ? (
                  <span className="mt-1 block font-medium text-red" role="alert">
                    {errors.email}
                  </span>
                ) : null}
              </label>
              <label className="block text-sm font-semibold sm:col-span-2">
                Project details / notes
                <textarea
                  value={form.notes}
                  onChange={(event) => update("notes", event.target.value)}
                  rows={4}
                  placeholder="Optional. A sentence or two is plenty."
                  className="mt-2 w-full border-2 border-ink bg-paper px-3 py-3 font-normal"
                />
              </label>
            </fieldset>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="border-2 border-ink bg-orange px-6 py-3 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink hover:text-paper"
              >
                Get my free quote
              </button>
              <p className="text-sm text-ink-soft">
                Or write {CONTACT_EMAIL} if you would rather skip the form.
              </p>
            </div>
            <p className="sr-only">{summaryPreview}</p>
          </form>
        )}
      </div>
    </section>
  );
}
