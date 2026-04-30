import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";

interface CustomerStoriesProps {
  stories: { logo: string; logoAlt: string; iconBg: string; name: string; description: string; href: string }[];
  ctaLabel: string;
  ctaHref: string;
}

export function CustomerStories({ stories, ctaLabel, ctaHref }: CustomerStoriesProps) {
  return (
    <div className="container-el col-borders">
      <div className="px-2 md:px-12 py-6 flex items-start justify-between gap-6 flex-wrap border-t border-black/5">
        <div className="flex items-start gap-4 flex-wrap">
          <div className="flex items-center -space-x-1.5">
            {stories.map((s) => (
              <div key={s.name} className={`w-9 h-9 rounded-md grid place-items-center border border-black/10 ${s.iconBg}`}>
                <Image src={s.logo} alt={s.logoAlt} width={20} height={20} className="object-contain max-h-5" />
              </div>
            ))}
          </div>
          <div className="space-y-1">
            {stories.map((s, i) => (
              <Link key={s.name} href={s.href} className="group flex items-baseline gap-2 text-[14px]">
                <span className="font-medium">{s.name}</span>
                <ArrowUpRightIcon size={11} className="opacity-50 group-hover:opacity-100" />
                <span className="text-black/55">{s.description}</span>
              </Link>
            )).slice(0, 1)}
          </div>
        </div>
        <Link href={ctaHref} className="btn-pill btn-pill-secondary px-5 py-2 text-[14px]">
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
