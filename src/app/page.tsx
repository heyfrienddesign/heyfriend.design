import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Story } from "@/components/Story";
import { WorkGallery } from "@/components/WorkGallery";

export default function Home() {
  return (
    <>
      <a
        href="#quote"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:bg-orange focus:px-3 focus:py-2"
      >
        Skip to free quote
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Story />
        <Services />
        <WorkGallery />
        <Process />
        <QuoteBuilder />
      </main>
      <SiteFooter />
    </>
  );
}
