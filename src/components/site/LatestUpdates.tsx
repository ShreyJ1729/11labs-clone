import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";

const POSTS = [
  {
    title: "Introducing Flows in ElevenCreative",
    category: "Product",
    date: "Mar 11, 2026",
    image: "/images/blog-flows.webp",
    href: "/blog/flows",
  },
  {
    title: "Introducing ElevenLabs for Government",
    category: "Company",
    date: "Feb 11, 2026",
    image: "/images/blog-government.webp",
    href: "/blog/government",
  },
  {
    title: "Introducing Expressive Mode for ElevenAgents",
    category: "Product",
    date: "Feb 10, 2026",
    image: "/images/blog-expressive.webp",
    href: "/blog/expressive-mode",
  },
];

export function LatestUpdates() {
  return (
    <section className="relative section-pad">
      <div className="container-el col-borders">
        <div className="px-2 md:px-12 flex flex-wrap items-end justify-between gap-6 mb-10">
          <h2 className="font-display text-[34px] md:text-[48px] xl:text-[52px] font-light tracking-[-0.025em] leading-[1.05]">
            Latest updates
          </h2>
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-[14px] text-black/70 hover:text-black">
            All posts <ArrowUpRightIcon size={12} />
          </Link>
        </div>

        <div className="px-2 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-3">
          {POSTS.map((post) => (
            <Link key={post.title} href={post.href} className="group rounded-2xl bg-[#f6f3ee] border border-black/5 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] relative overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-[15px] font-medium leading-snug mb-4">{post.title}</p>
                <div className="mt-auto grid grid-cols-2 gap-2 pt-2 border-t border-black/5 text-[12px]">
                  <div>
                    <p className="text-black/45 mb-0.5">Category</p>
                    <p className="text-black/80">{post.category}</p>
                  </div>
                  <div>
                    <p className="text-black/45 mb-0.5">Date</p>
                    <p className="text-black/80">{post.date}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
