"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type Tab = "creative" | "agents" | "api";

const TABS: { id: Tab; label: string; orb: string }[] = [
  { id: "creative", label: "ElevenCreative", orb: "/images/eleven-creative.png" },
  { id: "agents", label: "ElevenAgents", orb: "/images/eleven-agents.png" },
  { id: "api", label: "ElevenAPI", orb: "/images/eleven-api.png" },
];

const SUBNAV = ["AI Voice Generator", "Text to Speech", "Music", "Speech to Text", "Voice Cloning"];

interface OrbCard {
  title: string;
  description: string;
  // gradient style
  hue: string;
}

const CARDS: OrbCard[] = [
  { title: "Narration", description: "Expressive voices that bring audiobooks and podcasts to life.", hue: "from-rose-300 via-orange-400 to-red-500" },
  { title: "Advertisement", description: "Persuasive voices that drive action and brand recall.", hue: "from-purple-200 via-fuchsia-400 to-purple-700" },
  { title: "Characters", description: "Playful and engaging voices for cartoons or video games.", hue: "from-orange-100 via-rose-200 to-orange-400" },
  { title: "Conversational", description: "Natural voices perfect for informal scenarios.", hue: "from-yellow-100 via-orange-200 to-orange-400" },
  { title: "Social Media", description: "Trendy, attention-grabbing voices for short-form content.", hue: "from-emerald-200 via-teal-300 to-cyan-400" },
];

export function Hero() {
  const [tab, setTab] = useState<Tab>("creative");
  const [active, setActive] = useState(1); // index of centered card

  const next = () => setActive((i) => (i + 1) % CARDS.length);
  const prev = () => setActive((i) => (i - 1 + CARDS.length) % CARDS.length);

  return (
    <section className="relative pt-12 pb-10 md:pt-20 md:pb-16">
      {/* Top heading row */}
      <div className="container-el">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-8 gap-x-12">
          <div>
            <h1 className="font-display font-light text-[40px] md:text-[52px] xl:text-[60px] leading-[1] tracking-[-0.025em] text-black">
              Bringing<br />technology to life
            </h1>
            <div className="mt-6 flex gap-3">
              <Link href="/sign-up" className="btn-pill btn-pill-primary px-5 py-2.5 text-[15px]">
                Sign up
              </Link>
              <Link href="/contact" className="btn-pill btn-pill-secondary px-5 py-2.5 text-[15px]">
                Contact sales
              </Link>
            </div>
          </div>
          <div className="lg:pt-3 max-w-md text-[16px] leading-[1.5] text-black/80">
            <p>
              Powering the best enterprises, creators, and developers. From
              ElevenAgents for customer experience, ElevenCreative for content
              creation, to the leading AI voice generator.
            </p>
          </div>
        </div>
      </div>

      {/* Stacked / carousel card area */}
      <div className="container-el mt-10 md:mt-14">
        <div className="rounded-2xl bg-[#f5f3f1]/70 border border-black/5 overflow-hidden">
          {/* Top bar with tabs and meta */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 pt-5 pb-3">
            <div className="inline-flex items-center gap-1 rounded-full bg-white/70 p-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] transition-colors",
                    tab === t.id ? "bg-white shadow-sm" : "text-black/70 hover:text-black"
                  )}
                >
                  <Image src={t.orb} alt="" width={20} height={20} className="rounded-full" />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
            <div className="text-right">
              <div className="text-[15px] font-medium text-black">AI Voice Generator</div>
              <div className="text-[13px] text-black/60">Access a library of 10,000+ studio quality AI voices</div>
            </div>
          </div>

          {/* Orb row */}
          <div className="relative px-6 py-6 md:py-10">
            <div className="grid grid-cols-5 gap-4 md:gap-8 items-end">
              {CARDS.map((c, i) => {
                const distance = Math.abs(i - active);
                const visible = distance <= 2;
                const isActive = i === active;
                return (
                  <div
                    key={c.title}
                    className={cn(
                      "transition-all duration-500",
                      visible ? "opacity-100" : "opacity-0",
                      distance === 1 && "scale-90",
                      distance === 2 && "scale-75 opacity-40",
                    )}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div
                        className={cn(
                          "rounded-full bg-gradient-to-br shadow-inner mb-4 aspect-square w-full max-w-[180px]",
                          c.hue,
                          isActive && "ring-1 ring-black/5"
                        )}
                        style={{ filter: "saturate(1.1)" }}
                      />
                      <div className="flex items-center gap-1 text-[15px] font-medium">
                        {c.title}
                        {isActive && <ArrowUpRightIcon size={14} />}
                      </div>
                      <p className="mt-1 max-w-[180px] text-[13px] text-black/60 leading-snug">
                        {c.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* arrows */}
            <button
              onClick={prev}
              aria-label="Previous"
              className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow-sm border border-black/5"
            >
              <ChevronLeftIcon size={14} />
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow-sm border border-black/5"
            >
              <ChevronRightIcon size={14} />
            </button>
          </div>

          {/* Sub-nav */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/5 bg-white/40 px-4 py-3">
            <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {SUBNAV.map((s, i) => (
                <button
                  key={s}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-[13px] transition-colors whitespace-nowrap",
                    i === 0
                      ? "border-black/15 bg-white text-black"
                      : "border-transparent text-black/70 hover:text-black"
                  )}
                >
                  {s}
                </button>
              ))}
            </nav>
            <Link href="/sign-up" className="btn-pill btn-pill-primary px-5 py-1.5 text-[13px]">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
