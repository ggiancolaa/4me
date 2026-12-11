import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ProductLanding } from "@/landing/product-landing";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "4me — Know your size and how it’ll feel",
  description:
    "4me learns from the clothes you already own and tells you your size, and whether you’ll enjoy it, at any brand.",
  openGraph: {
    title: "4me — Know your size and how it’ll feel",
    description:
      "4me learns from the clothes you already own and tells you your size, and whether you’ll enjoy it, at any brand.",
  },
};

export default function Home() {
  return <ProductLanding fontClass={inter.className} />;
}
