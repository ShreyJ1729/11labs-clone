"use client";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

const MODELS = [
  { name: "Eleven Multilingual v2", description: "Our most consistent and lifelike Text to Speech model", date: "Aug 2023" },
  { name: "Eleven Turbo v2", description: "Our high-quality, low-latency Text to Speech model", date: "Nov 2023" },
  { name: "Eleven Flash v2.5", description: "Our ultra-low latency Text to Speech model", date: "Jan 2024" },
];

export function Research() {
  return (
    <section className="relative section-pad">
      <div className="container-el col-borders">
        <div className="px-2 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-y-6 gap-x-12 mb-10">
          <h2 className="font-display text-[34px] md:text-[48px] xl:text-[52px] font-light tracking-[-0.025em] leading-[1.05]">
            Research that redefines human technology interaction
          </h2>
          <p className="text-[16px] leading-[1.5] text-black/75 max-w-md lg:pt-3">
            Our vision is to make communication and creation with technology
            seamless. We build our own foundational models, beginning with the
            first human-like voice model and now extending far beyond voice.
          </p>
        </div>

        {/* Timeline */}
        <div className="px-2 md:px-12">
          <div className="relative rounded-2xl border border-black/5 bg-[#f6f3ee] py-12 px-4 md:px-10">
            <div className="relative h-32">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {Array.from({ length: 60 }).map((_, i) => {
                  const isMajor = i % 5 === 0;
                  const isHighlight = i === 30;
                  return (
                    <span
                      key={i}
                      className="inline-block w-px shrink-0 bg-black/30"
                      style={{
                        height: isHighlight ? 70 : isMajor ? 18 : 8,
                        opacity: isHighlight ? 1 : 0.55,
                      }}
                    />
                  );
                })}
              </div>
              <div className="absolute right-2 top-2 text-[13px] text-black/80">
                Expressive Mode for Agents
              </div>
            </div>

            <button className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-white border border-black/10 shadow-sm">
              <ChevronLeftIcon size={14} />
            </button>
            <button className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-white border border-black/10 shadow-sm">
              <ChevronRightIcon size={14} />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
            {MODELS.map((m) => (
              <div key={m.name} className="rounded-xl border border-black/5 bg-[#f6f3ee] p-4">
                <p className="text-[14px] font-medium">{m.name}</p>
                <p className="text-[13px] text-black/60 mt-1">{m.description}</p>
                <p className="text-[12px] text-black/45 mt-2 font-mono">{m.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Latest research cards */}
        <div className="px-2 md:px-12 mt-10">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <p className="text-[14px] text-black/70 max-w-2xl">
              Advancing research beyond voice into transcription, music, voice
              cloning, intelligent agents, and more.
            </p>
            <Link href="/research" className="btn-pill btn-pill-secondary px-5 py-2 text-[14px]">
              Learn more
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link href="/blog/scribe-v2" className="group relative aspect-[16/9] rounded-2xl overflow-hidden">
              <Image src="/images/research-purple.webp" alt="" fill className="object-cover" />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors" />
              <div className="absolute inset-x-5 bottom-5 text-white">
                <p className="text-[12px] mb-1 opacity-80">Jan 2026</p>
                <p className="text-[20px] font-display font-light tracking-tight">Introducing Scribe v2</p>
              </div>
            </Link>
            <Link href="/blog/eleven-music" className="group relative aspect-[16/9] rounded-2xl overflow-hidden">
              <Image src="/images/research-green.webp" alt="" fill className="object-cover" />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors" />
              <div className="absolute inset-x-5 bottom-5 text-white">
                <p className="text-[12px] mb-1 opacity-80">Aug 2025</p>
                <p className="text-[20px] font-display font-light tracking-tight">Eleven Music is Here</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
