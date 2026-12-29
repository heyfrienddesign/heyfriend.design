const STEPS = [
  {
    number: "01",
    title: "Send the basics",
    body: "A two-minute free quote form. No massive brief required — just what you are making and how to reach you.",
  },
  {
    number: "02",
    title: "Scope & rough pricing",
    body: "A fast, direct reply with clear options and a timeline. You will know what it takes before we start.",
  },
  {
    number: "03",
    title: "Design, pull ink & ship",
    body: "We design the work, print the merch, and ship it — or roll up to your event for a live printing pop-up.",
  },
];

export function Process() {
  return (
    <section id="process" className="section-anchor border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
          04 / Process
        </p>
        <h2 className="display mt-3 text-5xl sm:text-6xl">How it works</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((step) => (
            <article key={step.number} className="border-2 border-ink bg-paper p-6">
              <p className="display text-5xl">{step.number}</p>
              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink-soft">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
