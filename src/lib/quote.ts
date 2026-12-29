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

export type QuotePayload = {
  services: ServiceId[];
  quantity: string;
  garments: string[];
  artwork: string;
  eventDate: string;
  eventLocation: string;
  scope: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  notes: string;
};

export type QuoteErrors = Partial<Record<keyof QuotePayload | "form", string>>;

const SERVICE_IDS = new Set(QUOTE_SERVICES.map((service) => service.id));
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EMPTY_QUOTE: QuotePayload = {
  services: [],
  quantity: "",
  garments: [],
  artwork: "",
  eventDate: "",
  eventLocation: "",
  scope: "",
  timeline: "",
  budget: "",
  name: "",
  email: "",
  notes: "",
};

function asString(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function asStringArray(value: unknown, allowed: readonly string[]): string[] {
  if (!Array.isArray(value)) return [];
  const allowedSet = new Set(allowed);
  return [...new Set(value.filter((item): item is string => typeof item === "string"))]
    .filter((item) => allowedSet.has(item))
    .slice(0, allowed.length);
}

export function parseQuotePayload(input: unknown): QuotePayload {
  const data = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const services = Array.isArray(data.services)
    ? [...new Set(data.services.filter((item): item is ServiceId => typeof item === "string" && SERVICE_IDS.has(item as ServiceId)))]
    : [];

  return {
    services,
    quantity: QUANTITY_OPTIONS.includes(data.quantity as (typeof QUANTITY_OPTIONS)[number])
      ? String(data.quantity)
      : "",
    garments: asStringArray(data.garments, GARMENT_OPTIONS),
    artwork: ARTWORK_OPTIONS.includes(data.artwork as (typeof ARTWORK_OPTIONS)[number])
      ? String(data.artwork)
      : "",
    eventDate: asString(data.eventDate, 40),
    eventLocation: asString(data.eventLocation, 120),
    scope: SCOPE_OPTIONS.includes(data.scope as (typeof SCOPE_OPTIONS)[number])
      ? String(data.scope)
      : "",
    timeline: TIMELINE_OPTIONS.includes(data.timeline as (typeof TIMELINE_OPTIONS)[number])
      ? String(data.timeline)
      : "",
    budget: BUDGET_OPTIONS.includes(data.budget as (typeof BUDGET_OPTIONS)[number])
      ? String(data.budget)
      : "",
    name: asString(data.name, 80),
    email: asString(data.email, 120).toLowerCase(),
    notes: asString(data.notes, 2000),
  };
}

export function validateQuote(payload: QuotePayload): QuoteErrors {
  const errors: QuoteErrors = {};

  if (payload.services.length === 0) {
    errors.services = "Pick at least one thing we should make.";
  }
  if (!payload.name) {
    errors.name = "Add your name so we know who to write back to.";
  }
  if (!payload.email) {
    errors.email = "Add an email so we can send the quote.";
  } else if (!EMAIL_PATTERN.test(payload.email)) {
    errors.email = "That email does not look quite right.";
  }

  return errors;
}

export function serviceLabel(id: ServiceId): string {
  return QUOTE_SERVICES.find((service) => service.id === id)?.label ?? id;
}

export function formatQuoteSummary(payload: QuotePayload): string {
  const lines = [
    "Hey Friend — free quote request",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Making: ${payload.services.map(serviceLabel).join(", ")}`,
  ];

  if (payload.services.includes("screen-printing")) {
    if (payload.quantity) lines.push(`Quantity: ${payload.quantity}`);
    if (payload.garments.length) lines.push(`Garments: ${payload.garments.join(", ")}`);
    if (payload.artwork) lines.push(`Artwork: ${payload.artwork}`);
  }

  if (payload.services.includes("live-popup")) {
    if (payload.eventDate) lines.push(`Event date: ${payload.eventDate}`);
    if (payload.eventLocation) lines.push(`Event city / venue: ${payload.eventLocation}`);
  }

  if (
    (payload.services.includes("branding") || payload.services.includes("product-web")) &&
    payload.scope
  ) {
    lines.push(`Scope: ${payload.scope}`);
  }

  if (payload.timeline) lines.push(`Timeline: ${payload.timeline}`);
  if (payload.budget) lines.push(`Budget: ${payload.budget}`);
  if (payload.notes) {
    lines.push("", "Notes:", payload.notes);
  }

  lines.push("", "Sent from the Hey Friend quote builder.");
  return lines.join("\n");
}

export function buildMailtoHref(payload: QuotePayload): string {
  const subject = `Free quote: ${payload.services.map(serviceLabel).join(", ") || "Hey Friend project"}`;
  const body = formatQuoteSummary(payload);
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
