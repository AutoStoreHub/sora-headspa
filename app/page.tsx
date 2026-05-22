import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { EmailCapture } from "@/components/EmailCapture";
import { Footer } from "@/components/Footer";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MarqueeStrip />

        {/* Featured products */}
        <section className="py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="flex items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-muted font-medium mb-4">
                  The lineup
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.025em] leading-none text-ink">
                  Build your ritual.
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
              {PRODUCTS.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        <HowItWorks />
        <Testimonials />
        <EmailCapture />
      </main>
      <Footer />
    </>
  );
}
