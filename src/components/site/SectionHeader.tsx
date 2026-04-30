import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  tag?: string;
  tagDot?: string; // tailwind bg color class
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  align?: "left" | "center";
}

export function SectionHeader({ tag, tagDot, title, description, ctaLabel, ctaHref, align = "left" }: SectionHeaderProps) {
  return (
    <div className={cn("px-2 md:px-12 max-w-6xl", align === "center" && "mx-auto text-center")}>
      {tag && (
        <div className={cn("inline-flex items-center gap-2 mb-4", align === "center" && "justify-center")}>
          {tagDot && <span className={cn("inline-block w-1.5 h-1.5 rounded-full", tagDot)} />}
          <span className="text-[13px] font-medium text-black/60">{tag}</span>
        </div>
      )}

      <div className={cn("grid grid-cols-1 lg:grid-cols-2 gap-y-6 gap-x-12 items-end", align === "center" && "lg:grid-cols-1")}>
        <h2 className="font-display text-[34px] md:text-[48px] xl:text-[56px] font-light tracking-[-0.025em] leading-[1.05] max-w-2xl">
          {title}
        </h2>
        {description && (
          <p className="text-[16px] leading-[1.5] text-black/75 max-w-md">
            {description}
          </p>
        )}
      </div>

      {ctaLabel && ctaHref && (
        <div className={cn("mt-7", align === "center" && "flex justify-center")}>
          <Link
            href={ctaHref}
            className="btn-pill btn-pill-primary px-5 py-2.5 text-[14px]"
          >
            {ctaLabel}
          </Link>
        </div>
      )}
    </div>
  );
}
