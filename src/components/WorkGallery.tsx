"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { PROJECTS, WORK_FILTERS, type Project, type WorkFilter } from "@/lib/content";

export function WorkGallery() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const [active, setActive] = useState<Project | null>(null);

  const visible = useMemo(() => {
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.filters.includes(filter));
  }, [filter]);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="work" className="section-anchor border-b-2 border-ink bg-paper-deep">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
              03 / Work
            </p>
            <h2 className="display mt-3 text-5xl sm:text-6xl">Selected work</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter work">
            {WORK_FILTERS.map((item) => {
              const selected = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`border-2 border-ink px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] ${
                    selected ? "bg-ink text-paper" : "bg-paper hover:bg-orange"
                  }`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {visible.map((project) => (
            <button
              key={project.slug}
              type="button"
              className="group overflow-hidden border-2 border-ink bg-paper text-left print-shadow"
              onClick={() => setActive(project)}
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-ink bg-paper-deep">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-end justify-between gap-4 p-4">
                <div>
                  <h3 className="text-xl font-semibold">{project.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{project.categories}</p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Inspect
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setActive(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-auto border-2 border-paper bg-paper"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-ink px-4 py-3">
              <div>
                <h3 id="lightbox-title" className="text-xl font-semibold">
                  {active.name}
                </h3>
                <p className="text-sm text-ink-soft">{active.categories}</p>
              </div>
              <button
                type="button"
                className="border-2 border-ink px-3 py-2 text-xs font-semibold uppercase tracking-widest"
                onClick={() => setActive(null)}
              >
                Close
              </button>
            </div>
            <div className="relative bg-paper-deep">
              <Image
                src={active.image}
                alt={active.alt}
                width={1400}
                height={1050}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
