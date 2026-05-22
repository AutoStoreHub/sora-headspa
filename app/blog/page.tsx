import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const POSTS = [
  {
    slug: "rosemary-vs-minoxidil",
    date: "May 12, 2026",
    tag: "Science",
    title: "Rosemary Oil vs. Minoxidil: What the Research Actually Shows",
    excerpt: "A 2023 study published in Skinmed found that rosemary oil matched 2% minoxidil for hair count at 6 months, with significantly fewer side effects. Here's what that means for your routine.",
    readTime: "5 min",
  },
  {
    slug: "japanese-head-spa-guide",
    date: "April 28, 2026",
    tag: "Ritual",
    title: "The Japanese Head Spa Protocol: A Step-by-Step Guide",
    excerpt: "Head spas in Japan are a $2B industry built around a specific three-phase protocol: lymphatic drainage, oil treatment, and heat-assisted massage. We break down every step.",
    readTime: "7 min",
  },
  {
    slug: "scalp-circulation-hair-growth",
    date: "April 10, 2026",
    tag: "Science",
    title: "Why Scalp Circulation is the Missing Link in Hair Growth",
    excerpt: "The dermal papilla — the cluster of cells at the base of every hair follicle — is entirely dependent on blood flow for nutrients and oxygen. Mechanical stimulation is the most direct way to improve it.",
    readTime: "6 min",
  },
  {
    slug: "gua-sha-scalp",
    date: "March 25, 2026",
    tag: "Ritual",
    title: "Gua Sha for the Scalp: Why It's Not Just a Trend",
    excerpt: "Traditional gua sha uses gentle scraping pressure to move stagnant lymph and increase local circulation. On the scalp, this prepares the follicle environment before oil application.",
    readTime: "4 min",
  },
];

export const metadata = { title: "Blog — SORA" };

export default function BlogPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-12 pb-8 border-b border-border">
          <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-3">Scalp intelligence</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.025em] leading-none text-ink">The SORA Journal</h1>
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10 py-12">
          <div className="divide-y divide-border">
            {POSTS.map((post) => (
              <div key={post.slug} className="grid grid-cols-1 md:grid-cols-[200px_1fr_auto] gap-4 md:gap-10 py-8 items-start group">
                <div>
                  <span className="text-[0.6rem] tracking-[0.15em] uppercase font-semibold text-accent">{post.tag}</span>
                  <p className="text-xs text-ink-muted mt-1">{post.date}</p>
                </div>
                <div>
                  <h2 className="text-base md:text-lg font-bold text-ink mb-2 group-hover:text-accent transition-colors duration-200 max-w-[52ch]">
                    {post.title}
                  </h2>
                  <p className="text-sm text-ink-muted leading-relaxed max-w-[60ch]">{post.excerpt}</p>
                </div>
                <div className="flex items-start gap-4 flex-shrink-0">
                  <span className="text-xs text-ink-muted">{post.readTime} read</span>
                  <Link href={`/blog/${post.slug}`} className="text-ink-muted hover:text-accent transition-colors">
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
