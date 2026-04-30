"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Tab = "creative" | "agents";

const SHOWCASES: Record<Tab, { title: string; description: string; image: string; href: string; logo?: string }[]> = {
  creative: [
    {
      title: "ElevenLabs showcases multilingual AI voice technology with NVIDIA ACE at Computex",
      description: "",
      image: "/images/showcase-nvidia.webp",
      href: "/blog/nvidia",
      logo: "/logos/nvidia.svg",
    },
    {
      title: "ElevenLabs AI voice revives Salvador Dalí with a surreal twist",
      description: "",
      image: "/images/showcase-dali.webp",
      href: "/blog/dali",
    },
    {
      title: "Ukrainian public broadcasting uses ElevenLabs for accessible content",
      description: "",
      image: "/images/showcase-ukraine.webp",
      href: "/blog/ukraine",
    },
    {
      title: "Matthew McConaughey reimagines storytelling with AI voice",
      description: "",
      image: "/images/showcase-mcconaughey.webp",
      href: "/blog/mcconaughey",
    },
  ],
  agents: [
    {
      title: "ElevenLabs showcases multilingual AI voice technology with NVIDIA ACE at Computex",
      description: "",
      image: "/images/showcase-nvidia.webp",
      href: "/blog/nvidia",
      logo: "/logos/nvidia.svg",
    },
    {
      title: "ElevenLabs AI voice revives Salvador Dalí with a surreal twist",
      description: "",
      image: "/images/showcase-dali.webp",
      href: "/blog/dali",
    },
    {
      title: "Ukrainian public broadcasting uses ElevenLabs for accessible content",
      description: "",
      image: "/images/showcase-ukraine.webp",
      href: "/blog/ukraine",
    },
    {
      title: "Matthew McConaughey reimagines storytelling with AI voice",
      description: "",
      image: "/images/showcase-mcconaughey.webp",
      href: "/blog/mcconaughey",
    },
  ],
};

export function Showcase() {
  const [tab, setTab] = useState<Tab>("creative");
  const cards = SHOWCASES[tab];

  return (
    <section className="relative section-pad">
      <div className="container-el col-borders">
        <div className="px-2 md:px-12 text-center mb-8">
          <h2 className="font-display text-[34px] md:text-[48px] xl:text-[52px] font-light tracking-[-0.025em] leading-[1.05] max-w-3xl mx-auto">
            Showcasing the global impact of AI audio research
          </h2>
        </div>

        {/* tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center rounded-full border border-black/10 bg-white p-1">
            {(["creative", "agents"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-[13px] transition-colors",
                  tab === t ? "bg-eggshell text-black" : "text-black/60 hover:text-black"
                )}
              >
                {t === "creative" ? "ElevenCreative" : "ElevenAgents"}
              </button>
            ))}
          </div>
        </div>

        <div className="px-2 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-3">
          {cards.map((card) => (
            <Link
              key={card.image}
              href={card.href}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-200"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              {card.logo && (
                <div className="absolute top-3 left-3">
                  <Image src={card.logo} alt="" width={50} height={20} className="brightness-0 invert" />
                </div>
              )}
              <div className="absolute inset-x-3 bottom-3 text-white">
                <p className="text-[13px] leading-snug font-medium line-clamp-3">{card.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
