import Link from "next/link";

export function CtaSection() {
  return (
    <section className="relative section-pad">
      <div className="container-el col-borders">
        <div className="px-2 md:px-12 py-12 md:py-16 border-t border-b border-black/5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[36px] md:text-[56px] xl:text-[64px] font-light tracking-[-0.025em] leading-[1] max-w-2xl">
            The most realistic voice AI platform
          </h2>
          <div className="flex gap-3">
            <Link href="/contact" className="btn-pill btn-pill-secondary px-5 py-2.5 text-[14px]">
              Talk to sales
            </Link>
            <Link href="/sign-up" className="btn-pill btn-pill-primary px-5 py-2.5 text-[14px]">
              Create an AI agent
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
