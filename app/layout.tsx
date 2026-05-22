import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { CartDrawer } from "@/components/CartDrawer";
import { SocialProofToast } from "@/components/SocialProofToast";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SORA — The At-Home Head Spa",
  description:
    "Scalp health, stress relief, and hair growth in 15 minutes. SORA Pro brings 42°C heat and dual vibration to your shower.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-canvas text-ink">
        <CartProvider>
          <AnnouncementBar />
          {children}
          <CartDrawer />
          <SocialProofToast />
        </CartProvider>
      </body>
    </html>
  );
}
