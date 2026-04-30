import * as React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

export const ArrowUpRightIcon = ({ size = 16, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
    <path d="M5 11L11 5M11 5H6M11 5V10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowRightIcon = ({ size = 16, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
    <path d="M3 8H13M13 8L9 4M13 8L9 12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowLeftIcon = ({ size = 16, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
    <path d="M13 8H3M3 8L7 4M3 8L7 12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronDownIcon = ({ size = 14, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
    <path d="M4 6L8 10L12 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronLeftIcon = ({ size = 16, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
    <path d="M10 4L6 8L10 12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronRightIcon = ({ size = 16, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
    <path d="M6 4L10 8L6 12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PlayIcon = ({ size = 14, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" {...p}>
    <path d="M3 1.5V12.5L12 7L3 1.5Z" />
  </svg>
);

export const SparkleIcon = ({ size = 16, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <path d="M8 1V15M1 8H15M3 3L13 13M13 3L3 13" strokeLinecap="round" />
  </svg>
);

export const GlobeIcon = ({ size = 16, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}>
    <circle cx="8" cy="8" r="6.5" />
    <ellipse cx="8" cy="8" rx="3" ry="6.5" />
    <path d="M1.5 8H14.5" />
  </svg>
);

export const CheckIcon = ({ size = 16, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}>
    <path d="M3 8L7 12L13 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ElevenLabsLogo = ({ className = "" }: { className?: string }) => (
  // Logo word-mark with the "II" iconic prefix
  <span className={`inline-flex items-center gap-1 font-display font-bold tracking-tight ${className}`}>
    <svg width="14" height="20" viewBox="0 0 14 20" fill="currentColor" aria-hidden>
      <rect x="0" y="0" width="4" height="20" />
      <rect x="9" y="0" width="4" height="20" />
    </svg>
    <span className="text-[1.0625rem] leading-none">ElevenLabs</span>
  </span>
);

export const SmallLogoMark = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size * (20 / 14)} viewBox="0 0 14 20" fill="currentColor" aria-hidden>
    <rect x="0" y="0" width="4" height="20" />
    <rect x="9" y="0" width="4" height="20" />
  </svg>
);

/* Section/feature icons used across bento tiles & footer category headers */
export const EditorIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <rect x="2.5" y="2.5" width="15" height="15" rx="2" />
    <path d="M6 7H14M6 10H14M6 13H10" strokeLinecap="round" />
  </svg>
);

export const MusicIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <path d="M7 14V5L15 3.5V12.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="5.5" cy="14" r="1.8" />
    <circle cx="13.5" cy="12.5" r="1.8" />
  </svg>
);

export const SfxIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <circle cx="10" cy="10" r="7.5" />
    <path d="M10 4V10L14 12" strokeLinecap="round" />
  </svg>
);

export const VoicesIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <line x1="3" y1="10" x2="3" y2="10" strokeLinecap="round" strokeWidth="2" />
    <line x1="6" y1="6" x2="6" y2="14" strokeLinecap="round" strokeWidth="2" />
    <line x1="9" y1="3" x2="9" y2="17" strokeLinecap="round" strokeWidth="2" />
    <line x1="12" y1="6" x2="12" y2="14" strokeLinecap="round" strokeWidth="2" />
    <line x1="15" y1="8" x2="15" y2="12" strokeLinecap="round" strokeWidth="2" />
    <line x1="18" y1="10" x2="18" y2="10" strokeLinecap="round" strokeWidth="2" />
  </svg>
);

export const ImageIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <rect x="2.5" y="3.5" width="15" height="13" rx="1.5" />
    <circle cx="7" cy="8" r="1.3" />
    <path d="M3 14L7 11L11 13L17 8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PhoneIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <rect x="6" y="2.5" width="8" height="15" rx="1.5" />
    <path d="M9 15h2" strokeLinecap="round" />
  </svg>
);

export const ChartIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <path d="M3 16h14M5 13l3-4 3 2 4-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ShieldIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <path d="M10 2.5L16 4.5V10c0 4-3 6.5-6 7.5-3-1-6-3.5-6-7.5V4.5L10 2.5Z" />
  </svg>
);

export const TerminalIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <rect x="2.5" y="3.5" width="15" height="13" rx="1.5" />
    <path d="M5 8l3 2-3 2M10 12h5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PlugIcon = ({ size = 18, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}>
    <path d="M7 5V2M13 5V2M5.5 5h9v5.5a4.5 4.5 0 0 1-9 0V5ZM10 15v3" strokeLinecap="round" />
  </svg>
);
