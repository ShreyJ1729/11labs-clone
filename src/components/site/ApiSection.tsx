import { SectionHeader } from "./SectionHeader";

const TILES = [
  {
    title: "Text to Speech API",
    description: "The most lifelike speech model. Best for podcasts, audiobooks, and characters.",
    models: [
      { name: "Eleven v2.5 Flash", desc: "75ms latency for conversational usecases" },
      { name: "Eleven v2 Multilingual", desc: "Best lifelike consistent speech" },
      { name: "Eleven v3", desc: "Our most expressive model yet" },
    ],
    visual: "code",
  },
  {
    title: "Speech to Text API",
    description: "The most accurate ASR model. Low cost and supporting speaker diarization and character level timestamps.",
    models: [
      { name: "Eleven Scribe", desc: "98% accuracy" },
    ],
    visual: "scribe",
  },
  {
    title: "Music API",
    description: "Compose original tracks. Built for production-quality results.",
    models: [
      { name: "Eleven Music", desc: "Studio-quality output" },
    ],
    visual: "music",
  },
];

export function ApiSection() {
  return (
    <section className="relative section-pad">
      <div className="container-el col-borders">
        <SectionHeader
          tag="ElevenAPI"
          tagDot="bg-blue-600"
          title="Or build anything with a powerful host of APIs"
          ctaLabel="Explore docs"
          ctaHref="/docs"
        />

        <div className="px-2 md:px-12 mt-12 space-y-3">
          {TILES.map((tile) => (
            <div key={tile.title} className="rounded-2xl border border-black/5 bg-[#f6f3ee] overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[280px]">
              <div className="p-6 lg:p-8 flex flex-col">
                <div className="mb-4">
                  <p className="text-[15px] font-medium mb-2">{tile.title}</p>
                  <p className="text-[14px] text-black/65 leading-snug max-w-md">{tile.description}</p>
                </div>
                <div className="mt-auto space-y-3 pt-6">
                  {tile.models.map((m) => (
                    <div key={m.name}>
                      <p className="text-[14px] font-medium">{m.name}</p>
                      <p className="text-[13px] text-black/60">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white border-l border-black/5 p-6 flex">
                {tile.visual === "code" && <CodeBlock />}
                {tile.visual === "scribe" && <ScribeVisual />}
                {tile.visual === "music" && <MusicVisual />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CodeBlock() {
  return (
    <pre className="font-mono text-[12px] leading-relaxed text-black/85 w-full overflow-auto">
{`import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

const client = new ElevenLabsClient();

const audio = await client.textToSpeech.convert("JBFq...", {
  text: "Hello world",
  modelId: "eleven_multilingual_v2",
});`}
    </pre>
  );
}

function ScribeVisual() {
  return (
    <div className="w-full grid place-items-center">
      <div className="w-full max-w-md space-y-3 -rotate-12">
        <div className="rounded-md bg-eggshell border border-black/10 px-3 py-1.5 text-[13px] inline-block">IIScribe</div>
        <div className="rounded-md bg-eggshell border border-black/10 px-3 py-1.5 text-[13px] text-black/60 inline-block">Gemini 2.0 Flash</div>
        <div className="rounded-md bg-eggshell border border-black/10 px-3 py-1.5 text-[13px] text-black/40 inline-block">Whisper Large v3</div>
      </div>
    </div>
  );
}

function MusicVisual() {
  return (
    <pre className="font-mono text-[12px] leading-relaxed text-black/85 w-full overflow-auto">
{`import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

const client = new ElevenLabsClient();

const track = await client.music.compose({
  prompt: "Upbeat synthwave with vocals",
  duration: 30,
});`}
    </pre>
  );
}
