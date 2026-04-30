"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDownIcon, SmallLogoMark } from "@/components/icons";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "ElevenCreative", href: "/creative" },
  { label: "ElevenAgents", href: "/agents" },
  { label: "ElevenAPI", href: "/api" },
  { label: "Resources", href: "#", caret: true },
  { label: "Enterprise", href: "/enterprise" },
  { label: "Pricing", href: "/pricing" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Standard top header (visible at top of page) */}
      <header className="relative z-40">
        <div className="container-el">
          <div className="flex h-16 items-center justify-between gap-x-7 xl:gap-x-9">
            <Link href="/" className="flex items-center gap-1.5">
              <SmallLogoMark size={11} />
              <span className="font-display font-bold text-[1rem] tracking-tight">
                ElevenLabs
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-x-1">
              {NAV.map((item) =>
                item.caret ? (
                  <button
                    key={item.label}
                    className="group flex items-center gap-1 px-3 py-2 text-[13px] text-black/80 hover:text-black transition-colors"
                  >
                    {item.label}
                    <ChevronDownIcon size={12} className="opacity-60" />
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center gap-1 px-3 py-2 text-[13px] text-black/80 hover:text-black transition-colors"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/login" className="btn-pill btn-pill-secondary text-[13px] px-4 py-1.5">
                Log in
              </Link>
              <Link href="/sign-up" className="btn-pill btn-pill-primary text-[13px] px-4 py-1.5">
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Floating header (slides down on scroll) */}
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out",
          scrolled ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        )}
      >
        <div className="bg-eggshell/85 backdrop-blur-md border-b border-black/5">
          <div className="container-el">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="flex items-center gap-1.5">
                <SmallLogoMark size={11} />
                <span className="font-display font-bold text-[1rem] tracking-tight">
                  ElevenLabs
                </span>
              </Link>
              <div className="flex items-center gap-2">
                <Link href="/contact" className="btn-pill btn-pill-secondary text-[13px] px-4 py-1.5">
                  Contact sales
                </Link>
                <Link href="/sign-up" className="btn-pill btn-pill-primary text-[13px] px-4 py-1.5">
                  Sign up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
