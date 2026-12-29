import { CONTACT_EMAIL, PERSONAL_SITE } from "@/lib/content";
import { SmileMark } from "@/components/SmileMark";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <SmileMark className="h-8 w-8 text-orange" />
          <p className="text-sm leading-6">
            © 2026 Hey Friend Design Shop · San Clemente, CA
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a className="font-semibold underline-offset-4 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <a
            className="text-ink-soft underline-offset-4 hover:underline"
            href={PERSONAL_SITE}
            target="_blank"
            rel="noreferrer"
          >
            michaelkuhn.design
          </a>
        </div>
      </div>
    </footer>
  );
}
