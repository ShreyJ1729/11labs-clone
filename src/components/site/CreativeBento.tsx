import Image from "next/image";
import { SectionHeader } from "./SectionHeader";
import { EditorIcon, MusicIcon, SfxIcon, VoicesIcon, ImageIcon } from "@/components/icons";

const FEATURES = [
  { icon: MusicIcon, title: "Music", description: "Generate studio-quality tracks instantly, any genre, any style, vocals or instrumental." },
  { icon: SfxIcon, title: "SFX", description: "Create custom sound effects, soundscapes and ambient audio or search the SFX library." },
  { icon: VoicesIcon, title: "Voices", description: "Clone a replica of your own voice, design one from a prompt, or explore 1000s of voices from the library." },
  { icon: ImageIcon, title: "Image & Video", description: "Create or edit images and turn ideas into videos with leading models like Veo, Sora, Seedance." },
];

export function CreativeBento() {
  return (
    <section className="relative section-pad pb-24">
      <div className="container-el col-borders">
        <SectionHeader
          tag="ElevenCreative"
          tagDot="bg-orange-500"
          title="Create, edit and localize in one AI platform"
          description="Create ultra-realistic speech, turn ideas into videos, compose music in any genre, or design immersive sound effects. Craft your next film, ad, audiobook, or podcast with our all-in-one platform."
          ctaLabel="Learn more"
          ctaHref="/creative"
        />

        <div className="px-2 md:px-12 mt-12 grid grid-cols-1 lg:grid-cols-2 gap-3">
          {/* Editor card */}
          <div className="relative rounded-2xl border border-black/5 bg-[#f6f3ee] overflow-hidden p-5 lg:p-7 min-h-[380px] flex flex-col">
            <div className="absolute inset-0 opacity-50" style={{
              background: 'radial-gradient(ellipse at top right, #f9b778, transparent 60%), radial-gradient(ellipse at bottom left, #a1baec, transparent 70%)',
            }} />
            <div className="relative">
              <div className="rounded-xl bg-white/80 backdrop-blur p-4 max-w-md mb-3 text-[13px] text-black/80 leading-snug">
                Amidst the outer atmosphere of the planet Aurora, the sky shimmered with fractured light, as though the planet&apos;s veil were made of stained glass suspended in space.
              </div>
              <div className="rounded-xl bg-white/60 backdrop-blur p-4 max-w-md text-[13px] text-black/55 leading-snug">
                Sensors pulsed with irregular patterns, the kind no algorithm could quite reconcile.
              </div>
            </div>
            <div className="relative mt-auto">
              <p className="text-[12px] text-black/50 mb-1">All-in-one AI editor</p>
              <p className="text-[15px] font-medium leading-snug">
                Create podcasts, audiobooks and voiceovers in an editor built on all of ElevenLabs&apos; audio research combined.
              </p>
            </div>
          </div>

          {/* Ultra-realistic speech */}
          <div className="relative rounded-2xl border border-black/5 bg-[#f6f3ee] overflow-hidden p-5 lg:p-7 min-h-[380px] flex flex-col">
            <div className="relative flex-1 grid place-items-center">
              <div className="w-full max-w-md rounded-xl bg-white border border-black/5 p-4 shadow-sm">
                <div className="text-[13px] text-black/80 leading-snug">
                  In the ancient land of Eldoria, where skies shimmered and forests, whispered secrets to the wind, lived a dragon named Zephyros.{" "}
                  <span className="text-blue-600 italic">[sarcastically]</span> Not the &ldquo;burn it all down&rdquo; kind...{" "}
                  <span className="text-blue-600 italic">[giggles]</span> but he was gentle, wise, with stars.{" "}
                  <span className="text-blue-600 italic">[whispers]</span> Even the birds fell silent when he spoke.
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-black/60">
                    <Image src="/images/flag-us.svg" alt="" width={14} height={14} className="rounded-full" />
                    English
                  </span>
                  <span className="text-[11px] text-black/60">Voice: Brian</span>
                </div>
              </div>
            </div>
            <div className="relative mt-4">
              <p className="text-[12px] text-black/50 mb-1">Ultra-realistic speech</p>
              <p className="text-[15px] font-medium leading-snug">
                Create controllable, expressive speech layered across 70+ languages.
              </p>
            </div>
          </div>
        </div>

        {/* 4-up feature row */}
        <div className="px-2 md:px-12 mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl border border-black/5 bg-[#f6f3ee] p-5 lg:p-6 min-h-[200px] flex flex-col">
              <Icon className="text-black/70" size={20} />
              <div className="mt-auto">
                <p className="text-[15px] font-medium leading-snug mb-1.5">{title}</p>
                <p className="text-[13px] text-black/60 leading-snug">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
