import type { ServiceId } from "@/lib/content";

export const QUOTE_EVENT = "heyfriend:quote";

export type QuoteIntentDetail = {
  services?: ServiceId[];
};

export function requestQuote(services?: ServiceId[]) {
  window.dispatchEvent(
    new CustomEvent<QuoteIntentDetail>(QUOTE_EVENT, {
      detail: { services },
    }),
  );
  document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
