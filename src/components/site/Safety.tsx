import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "./SectionHeader";

const CARDS = [
  {
    icon: "/images/safety-moderation.svg",
    title: "Moderation",
    description: "We actively monitor content generated with our technology.",
  },
  {
    icon: "/images/safety-accountability.svg",
    title: "Accountability",
    description: "We believe misuse must have consequences.",
  },
  {
    icon: "/images/safety-provenance.svg",
    title: "Provenance",
    description: "We believe that you should know if audio is AI-generated.",
  },
];

export function Safety() {
  return (
    <section className="relative section-pad">
      <div className="container-el col-borders">
        <div className="px-2 md:px-12 flex flex-wrap items-end justify-between gap-6 mb-10">
          <h2 className="font-display text-[34px] md:text-[48px] xl:text-[52px] font-light tracking-[-0.025em] leading-[1.05] max-w-md">
            Safety, built in
          </h2>
          <Link href="/safety" className="btn-pill btn-pill-secondary px-5 py-2 text-[14px]">
            Learn more
          </Link>
        </div>

        <div className="px-2 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-3">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-black/5 bg-[#f6f3ee] p-6 lg:p-8 min-h-[400px] flex flex-col"
            >
              <div className="grid place-items-center flex-1 py-8">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={220}
                  height={180}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-[16px] font-medium mb-2">{card.title}</p>
                <p className="text-[14px] text-black/60 leading-snug">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
