import Image from "next/image";
import { SectionHeader } from "./SectionHeader";
import { ChartIcon, PlugIcon, ShieldIcon, TerminalIcon } from "@/components/icons";

const FEATURES = [
  { icon: PlugIcon, title: "Integrations", description: "Connect to phone systems, CRMs, knowledge bases, and your business tools." },
  { icon: ChartIcon, title: "Evaluations", description: "Test and validate agents behave as expected before deployment." },
  { icon: ShieldIcon, title: "Guardrails", description: "Set safety rules that keep agent responses aligned with policy." },
  { icon: TerminalIcon, title: "Tools", description: "Give agents the ability to act on business logic and connect securely to systems." },
];

export function AgentsBento() {
  return (
    <section className="relative section-pad pb-24">
      <div className="container-el col-borders">
        <SectionHeader
          tag="ElevenAgents"
          tagDot="bg-emerald-500"
          title="Deploy agents that talk, type, and take action"
          description="Configure, deploy and monitor natural, human-sounding agents in 70+ languages with leading accuracy and ultra-low latency across voice or chat."
          ctaLabel="Learn more"
          ctaHref="/agents"
        />

        {/* Top row: omnichannel + analytics */}
        <div className="px-2 md:px-12 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-3">
          {/* Omnichannel card with chat mockup */}
          <div className="lg:col-span-2 relative rounded-2xl border border-black/5 overflow-hidden min-h-[380px] flex flex-col p-5 lg:p-7">
            <div className="absolute inset-0">
              <Image src="/images/agents-bg.webp" alt="" fill className="object-cover" />
              <div className="absolute inset-0 bg-black/10" />
            </div>
            <div className="relative space-y-2 max-w-md ml-auto">
              <ChatBubble side="left" text="Can I get a refund?" />
              <ChatBubble side="right" text="Sure. Can you share your order number please?" />
              <ChatBubble side="left" text="It's EL4543490" />
              <ChatBubble side="right" text="Thank you. I have initiated the order refund process." />
              <div className="flex justify-end">
                <span className="inline-flex items-center gap-2 rounded-full bg-purple-200/90 px-3 py-1.5 text-[12px] text-purple-900">
                  <span className="w-3 h-3 rounded-full bg-purple-500" /> Refund completed
                </span>
              </div>
            </div>
            <div className="relative mt-auto pt-6 text-white">
              <p className="text-[12px] text-white/70 mb-1">Omnichannel agents</p>
              <p className="text-[15px] font-medium leading-snug max-w-md">
                Agents listen, read and interact just like humans would across phone, chat, email and WhatsApp.
              </p>
            </div>
          </div>

          {/* Analytics card */}
          <div className="rounded-2xl border border-black/5 bg-[#f6f3ee] overflow-hidden p-5 lg:p-7 min-h-[380px] flex flex-col">
            <div className="rounded-xl bg-white border border-black/5 p-4 mb-4">
              <AnalyticsChart />
            </div>
            <div className="mt-auto">
              <p className="text-[12px] text-black/50 mb-1">Analytics</p>
              <p className="text-[15px] font-medium leading-snug">
                Easily measure success rates and CX metrics, optimizing flows over time.
              </p>
            </div>
          </div>
        </div>

        {/* 4-up feature row */}
        <div className="px-2 md:px-12 mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl border border-black/5 bg-[#f6f3ee] p-5 lg:p-6 min-h-[180px] flex flex-col">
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

function ChatBubble({ side, text }: { side: "left" | "right"; text: string }) {
  return (
    <div className={`flex ${side === "right" ? "justify-end" : "justify-start"}`}>
      <div className={`rounded-2xl px-3.5 py-2 max-w-[280px] text-[12.5px] leading-snug shadow-sm ${
        side === "right" ? "bg-purple-200/90 text-purple-900" : "bg-white/95 text-black"
      }`}>
        {text}
      </div>
    </div>
  );
}

function AnalyticsChart() {
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] text-black/60 mb-1.5">
        <span>Activity</span>
        <span>Last 7 days</span>
      </div>
      <svg viewBox="0 0 200 80" className="w-full h-32">
        <line x1="0" y1="40" x2="200" y2="40" stroke="#e5e5e5" strokeDasharray="2 2" />
        <line x1="0" y1="20" x2="200" y2="20" stroke="#e5e5e5" strokeDasharray="2 2" />
        <line x1="0" y1="60" x2="200" y2="60" stroke="#e5e5e5" strokeDasharray="2 2" />
        <polyline points="0,55 25,40 50,42 75,28 100,22 125,28 150,18 175,24 200,16"
                  fill="none" stroke="#f36f1c" strokeWidth="1.5" />
        <polyline points="0,65 25,55 50,58 75,50 100,48 125,52 150,40 175,46 200,38"
                  fill="none" stroke="#5d79df" strokeWidth="1.5" />
      </svg>
      <div className="flex items-center gap-3 text-[11px] mt-1">
        <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500" />87.37%</span>
        <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500" />61.71%</span>
      </div>
    </div>
  );
}
