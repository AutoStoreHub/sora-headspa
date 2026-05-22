import Link from "next/link";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export default function OrderSuccessPage() {
  return (
    <>
      <Nav />
      <main className="pt-20 min-h-[80vh] flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-accent-sub flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={28} weight="fill" className="text-accent" />
          </div>
          <h1 className="text-3xl font-bold text-ink tracking-tight mb-3">Order confirmed</h1>
          <p className="text-sm text-ink-muted mb-2">
            You&apos;ll receive a confirmation email shortly.
          </p>
          <p className="text-sm text-ink-muted mb-10">
            Orders placed before 2pm ET ship same day. Your tracking number arrives within 24 hours.
          </p>
          <div className="flex flex-col gap-3 items-center">
            <Link
              href="/products"
              className="inline-flex h-11 px-7 rounded-full bg-accent text-canvas text-sm font-semibold hover:bg-accent-hover active:scale-[0.97] transition-all items-center"
            >
              Continue shopping
            </Link>
            <Link href="/track" className="text-sm text-ink-muted hover:text-accent transition-colors">
              Track your order
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
