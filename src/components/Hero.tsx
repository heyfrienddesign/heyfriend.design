import Image from "next/image";
import { PROJECTS } from "@/lib/content";
import { QuoteButton } from "@/components/QuoteButton";

export function Hero() {
  const strip = [...PROJECTS, ...PROJECTS];

  return (
    <section id="top" className="border-b-2 border-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:py-20">
        <div>
          <p className="mb-5 inline-flex border-2 border-ink bg-orange px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]">
            San Clemente, CA · NC roots
          </p>
          <h1 className="display max-w-3xl text-[3.4rem] sm:text-7xl lg:text-[5.4rem]">
            Low-brow grit.
            <br />
            Crispy polish.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft sm:text-xl">
            Hey Friend is a small design shop that screen prints merch, shows up
            for live pop-ups, and designs the brand and product around it. Born
            in North Carolina, now based in San Clemente — serving Southern
            California and remote clients everywhere.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <QuoteButton>Get a Free Quote</QuoteButton>
            <a
              href="#work"
              className="inline-flex items-center justify-center border-2 border-ink px-5 py-3 text-sm font-semibold uppercase tracking-wide transition-colors hover:bg-ink hover:text-paper"
            >
              Explore the Work
            </a>
          </div>
        </div>

        <div className="relative min-h-[280px] lg:min-h-[420px]">
          <div className="print-shadow absolute left-0 top-4 w-[62%] overflow-hidden border-2 border-ink bg-paper-deep">
            <Image
              src="/images/hey-friend.png"
              alt="Hey Friend screen-printed tees on a beach"
              width={1024}
              height={768}
              className="h-auto w-full"
              priority
            />
          </div>
          <div className="print-shadow-orange absolute bottom-0 right-0 w-[58%] overflow-hidden border-2 border-ink bg-paper">
            <Image
              src="/images/donut-homie.png"
              alt="Donut Homie branding"
              width={1024}
              height={768}
              className="h-auto w-full"
              priority
            />
          </div>
        </div>
      </div>

      <div className="marquee overflow-hidden border-t-2 border-ink bg-ink py-3">
        <div className="marquee-track gap-3 pr-3">
          {strip.map((project, index) => (
            <figure
              key={`${project.slug}-${index}`}
              className="relative h-28 w-40 shrink-0 overflow-hidden border-2 border-paper sm:h-36 sm:w-52"
            >
              <Image
                src={project.image}
                alt=""
                fill
                sizes="208px"
                className="object-cover"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
