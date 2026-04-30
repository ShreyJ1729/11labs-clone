import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";

const LOGOS = [
  { src: "/logos/twilio.svg", alt: "Twilio" },
  { src: "/logos/disney.svg", alt: "The Walt Disney Studios" },
  { src: "/logos/kpn.svg", alt: "KPN" },
  { src: "/logos/tvs.svg", alt: "TVS" },
  { src: "/logos/telus.svg", alt: "Telus Digital" },
  { src: "/logos/cisco.svg", alt: "Cisco" },
  { src: "/logos/epic-games.svg", alt: "Epic Games" },
  { src: "/logos/nvidia.svg", alt: "NVIDIA" },
  { src: "/logos/revolut.svg", alt: "Revolut" },
  { src: "/logos/meta.svg", alt: "Meta" },
  { src: "/logos/bertelsmann.svg", alt: "Bertelsmann" },
  { src: "/logos/deliveroo.svg", alt: "Deliveroo" },
  { src: "/logos/chess.svg", alt: "Chess.com" },
  { src: "/logos/deutsche-telekom.svg", alt: "Deutsche Telekom" },
  { src: "/logos/meesho.svg", alt: "Meesho" },
  { src: "/logos/harvey.svg", alt: "Harvey" },
  { src: "/logos/salesforce.svg", alt: "Salesforce" },
];

export function LogoMarquee() {
  // Show in 3 rows of 6 for the static grid look (matches design)
  const ROW1 = LOGOS.slice(0, 6);
  const ROW2 = LOGOS.slice(6, 12);
  const ROW3 = LOGOS.slice(12, 18);

  return (
    <section className="relative pt-10 pb-12">
      <div className="container-el col-borders">
        <div className="px-2 md:px-12 flex items-center justify-between flex-wrap gap-4 pb-6">
          <p className="text-[14px] text-black/55">Trusted by leading developers and enterprises</p>
          <Link href="/customers" className="inline-flex items-center gap-1.5 text-[13px] text-black/70 hover:text-black">
            Read all stories <ArrowUpRightIcon size={11} />
          </Link>
        </div>

        <div className="px-2 md:px-12 space-y-8 py-6">
          {[ROW1, ROW2, ROW3].map((row, ri) => (
            <div key={ri} className="grid grid-cols-3 sm:grid-cols-6 gap-4 md:gap-8 items-center">
              {row.map((logo) => (
                <div key={logo.alt} className="grid place-items-center grayscale opacity-70 hover:opacity-100 transition-opacity">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={120}
                    height={32}
                    className="object-contain max-h-7 w-auto"
                    style={{ filter: "saturate(0)" }}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
