import Link from "next/link";
import { ChevronDownIcon, SmallLogoMark, GlobeIcon } from "@/components/icons";

const COLS = [
  {
    title: "ElevenCreative",
    links: [
      ["Text to Speech", "/text-to-speech"],
      ["Speech to Text", "/speech-to-text"],
      ["Voice Changer", "/voice-changer"],
      ["Text to Sound Effects", "/sound-effects"],
      ["Voice Cloning", "/voice-cloning"],
      ["Voice Isolator", "/voice-isolator"],
      ["AI Music Generator", "/music"],
      ["Studio", "/studio"],
      ["Voice Design", "/voice-design"],
      ["AI Voice Generator", "/ai-voice-generator"],
      ["AI Image Generator", "/image"],
      ["AI Video Generator", "/video"],
    ],
  },
  {
    title: "ElevenAgents",
    links: [
      ["Voice Agents", "/voice-agents"],
      ["Conversational AI", "/conversational-ai"],
      ["Integrations", "/agents/integrations"],
      ["Telecommunications", "/agents/telecommunications"],
      ["Financial Services", "/agents/financial-services"],
      ["Healthcare", "/agents/healthcare"],
      ["Technology", "/agents/technology"],
      ["Retail & E-commerce", "/agents/retail-ecommerce"],
      ["Customer Support", "/support"],
      ["Chatbots", "/chatbot"],
    ],
  },
  {
    title: "ElevenAPI",
    links: [
      ["API Reference", "/docs/api-reference"],
      ["Agents API", "/docs/eleven-api/quickstart"],
      ["Dubbing API", "/docs/dubbing"],
      ["Text to Speech API", "/text-to-speech-api"],
      ["Speech to Text API", "/speech-to-text-api"],
      ["Sound Effects API", "/docs/sound-effects"],
      ["Music API", "/docs/music"],
      ["API Key", "/app/settings/api-keys"],
    ],
  },
];

const COLS_2 = [
  {
    title: "Resources",
    links: [
      ["Blog", "/blog"],
      ["Iconic Marketplace", "/iconic-marketplace"],
      ["Impact Program", "/impact-program"],
      ["Startup Grants", "/startup-grants"],
      ["Help Center", "https://help.elevenlabs.io"],
      ["Webinars", "/webinars"],
      ["Docs", "/docs"],
      ["Enterprise", "/enterprise"],
      ["Trust Center", "https://compliance.elevenlabs.io"],
      ["India", "/india"],
    ],
  },
  {
    title: "Socials",
    links: [
      ["X", "https://x.com/elevenlabs"],
      ["X - Developers", "https://x.com/elevenlabsdevs"],
      ["LinkedIn", "https://linkedin.com/company/elevenlabsio"],
      ["GitHub", "https://github.com/elevenlabs"],
      ["YouTube", "https://youtube.com/@elevenlabsio"],
      ["YouTube - Developers", "https://youtube.com/@elevenlabsdevs"],
      ["Discord", "https://discord.gg/elevenlabs"],
      ["TikTok", "https://tiktok.com/@elevenlabs"],
      ["Instagram", "https://instagram.com/elevenlabsio"],
      ["Facebook", "https://facebook.com/elevenlabsio"],
      ["Reddit", "https://reddit.com/r/ElevenLabs"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Careers", "/careers"],
      ["Safety", "/safety"],
      ["Brand & Press Kit", "/brand"],
      ["EU Digital Services Act (DSA)", "/digital-services-act"],
      ["ElevenLabs Summit", "/events/elevenlabs-summit"],
    ],
  },
];

const LEGAL = [
  ["Terms", "/terms-of-use"],
  ["Privacy", "/privacy-policy"],
  ["Modern Slavery Policy", "/modern-slavery-policy-statement"],
  ["CCPA Notice", "/ccpa-notice-at-collection"],
  ["EU-US DPF Policy", "/eu-us-data-privacy-framework-policy"],
  ["AI Transparency", "/ai-transparency"],
];

export function Footer() {
  return (
    <footer className="relative pb-16 pt-12 md:pt-20">
      <div className="container-el col-borders">
        <div className="px-2 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-y-10 gap-x-6 mb-12">
            {/* Brand col */}
            <div className="col-span-2 md:col-span-3">
              <Link href="/" className="flex items-center gap-1.5">
                <SmallLogoMark size={11} />
                <span className="font-display font-bold text-[1rem] tracking-tight">ElevenLabs</span>
              </Link>
              <button className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-[13px] hover:bg-black/[0.02] transition-colors">
                <GlobeIcon size={14} />
                English
                <ChevronDownIcon size={11} />
              </button>
            </div>

            {COLS.map((col) => (
              <div key={col.title} className="col-span-1 md:col-span-3">
                <p className="text-[13px] font-medium text-black/55 mb-3">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-[14px] text-black/85 hover:text-black">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-12 gap-y-10 gap-x-6 mb-12">
            <div className="hidden md:block md:col-span-3" />
            {COLS_2.map((col) => (
              <div key={col.title} className="col-span-1 md:col-span-3">
                <p className="text-[13px] font-medium text-black/55 mb-3">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-[14px] text-black/85 hover:text-black">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-black/10 pt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] text-black/55">
            <span>© ElevenLabs {new Date().getFullYear()}</span>
            {LEGAL.map(([label, href]) => (
              <Link key={label} href={href} className="hover:text-black">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
