import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import CartToast from "@/components/CartToast";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OBSIDIAN | Artisanal Flame Burgers & Molten Cheese Dunk",
  description:
    "A modern, cinematic burger atelier crafted over 850°F white-hot charcoal embers, paired with slow-simmered house reductions and submerged in artisanal molten cheese fondue.",
  keywords: [
    "gourmet burgers",
    "cheese dunk",
    "flame grilled",
    "charcoal burgers",
    "artisanal brioche",
    "obsidian burger",
    "specialty burgers",
  ],
  authors: [{ name: "Obsidian Burger Co." }],
  openGraph: {
    title: "OBSIDIAN | Artisanal Flame Burgers & Molten Cheese Dunk",
    description:
      "Crafted over 850°F charcoal embers, paired with slow-simmered house reductions and submerged in molten fondue.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakartaSans.variable} scroll-smooth antialiased bg-[#0A0A0C]`}
    >
      <body className="min-h-screen bg-[#0A0A0C] text-[#F4F5F7] font-body selection:bg-amber-500/30 selection:text-white">
        <CartProvider>
          {children}
          <CartDrawer />
          <CartToast />
        </CartProvider>
      </body>
    </html>
  );
}
