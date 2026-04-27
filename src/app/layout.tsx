import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Proof Shop - Your One-Stop Online Store",
  description: "Shop thousands of quality products at unbeatable prices. Free shipping on orders over $75. Discover deals on electronics, fashion, home, and more at Proof Shop.",
  keywords: ["Proof Shop", "online shopping", "e-commerce", "deals", "free shipping", "electronics", "fashion", "home"],
  authors: [{ name: "Proof Shop" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Proof Shop - Your One-Stop Online Store",
    description: "Shop thousands of quality products at unbeatable prices.",
    siteName: "Proof Shop",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${outfit.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
