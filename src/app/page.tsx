import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { TwoPlatforms } from "@/components/site/TwoPlatforms";
import { CreativeBento } from "@/components/site/CreativeBento";
import { CustomerStories } from "@/components/site/CustomerStories";
import { AgentsBento } from "@/components/site/AgentsBento";
import { ApiSection } from "@/components/site/ApiSection";
import { Showcase } from "@/components/site/Showcase";
import { Research } from "@/components/site/Research";
import { Safety } from "@/components/site/Safety";
import { LatestUpdates } from "@/components/site/LatestUpdates";
import { CtaSection } from "@/components/site/CtaSection";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <main id="main" className="relative min-h-screen bg-eggshell text-black">
      <Header />
      <Hero />
      <LogoMarquee />
      <TwoPlatforms />
      <CreativeBento />
      <CustomerStories
        ctaLabel="Get started"
        ctaHref="/sign-up"
        stories={[
          { logo: "/logos/nvidia.svg", logoAlt: "NVIDIA", iconBg: "bg-emerald-500/90", name: "NVIDIA", description: "Using synthetic voice technology to power multilingual marketing content", href: "/customers/nvidia" },
          { logo: "/logos/clay.svg", logoAlt: "Clay", iconBg: "bg-neutral-300", name: "Clay", description: "Streamlining product updates and localization with AI voices", href: "/customers/clay" },
          { logo: "/logos/duolingo.svg", logoAlt: "Duolingo", iconBg: "bg-neutral-200", name: "Duolingo", description: "Character voices for learning and marketing", href: "/customers/duolingo" },
        ]}
      />
      <AgentsBento />
      <CustomerStories
        ctaLabel="Get started"
        ctaHref="/sign-up"
        stories={[
          { logo: "/logos/deliveroo.svg", logoAlt: "Deliveroo", iconBg: "bg-teal-500/90", name: "Deliveroo", description: "Using voice agents to enhance rider and restaurant experience", href: "/customers/deliveroo" },
          { logo: "/logos/meesho.svg", logoAlt: "Meesho", iconBg: "bg-neutral-300", name: "Meesho", description: "Delivering real-time, multilingual customer support with voice agents", href: "/customers/meesho" },
          { logo: "/logos/cars24.svg", logoAlt: "Cars24", iconBg: "bg-neutral-200", name: "Cars24", description: "Powering India's largest voice-driven car retail experience", href: "/customers/cars24" },
        ]}
      />
      <ApiSection />
      <Showcase />
      <Research />
      <Safety />
      <LatestUpdates />
      <CtaSection />
      <Footer />
    </main>
  );
}
