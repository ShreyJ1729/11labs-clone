import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";

export function TwoPlatforms() {
  return (
    <section className="relative section-pad">
      <div className="container-el col-borders">
        <div className="px-2 md:px-12 max-w-3xl mb-10 md:mb-14">
          <h2 className="font-display text-[36px] md:text-[52px] font-light tracking-[-0.025em] leading-[1.05]">
            Two platforms built on the same research foundation
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-2 md:px-12">
          <PlatformCard
            tag="ElevenCreative"
            tagColor="bg-orange-500"
            title="Generate ultra-realistic speech, videos, music, and sound effects."
            href="/creative"
            image="/images/app-creative.webp"
            alt="ElevenCreative app preview"
          />
          <PlatformCard
            tag="ElevenAgents"
            tagColor="bg-emerald-500"
            title="Configure, deploy and monitor conversational agents."
            href="/agents"
            image="/images/app-agents.webp"
            alt="ElevenAgents app preview"
          />
        </div>
      </div>
    </section>
  );
}

function PlatformCard(props: {
  tag: string;
  tagColor: string;
  title: string;
  href: string;
  image: string;
  alt: string;
}) {
  return (
    <Link
      href={props.href}
      className="group relative block rounded-2xl bg-[#f5f3f1] border border-black/5 overflow-hidden transition-shadow hover:shadow-lg"
    >
      <div className="p-6 md:p-8 pb-4 flex items-start justify-between">
        <div>
          <div className="inline-flex items-center gap-2 mb-4">
            <span className={`inline-block w-1.5 h-1.5 rounded-full ${props.tagColor}`} />
            <span className="text-[13px] font-medium text-black/70">{props.tag}</span>
          </div>
          <p className="font-display text-[20px] md:text-[24px] font-light leading-[1.25] tracking-[-0.015em] max-w-md">
            {props.title}
          </p>
        </div>
        <div className="grid place-items-center w-9 h-9 rounded-full bg-white/70 border border-black/10 group-hover:bg-white transition-colors">
          <ArrowUpRightIcon size={14} />
        </div>
      </div>
      <div className="px-6 md:px-8">
        <div className="rounded-t-xl overflow-hidden border border-b-0 border-black/5 bg-white">
          <Image
            src={props.image}
            alt={props.alt}
            width={1200}
            height={700}
            className="w-full h-auto"
          />
        </div>
      </div>
    </Link>
  );
}
