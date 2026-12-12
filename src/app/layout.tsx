import type { Metadata } from "next";
import { Inter, Noto_Sans_Thai, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-outfit",
  display: "swap",
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-thai",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Axercise — Tammadon Suksa | Portfolio",
  description:
    "Portfolio of Tammadon Suksa (Axercise), Software Engineer studying at IT KMITL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${notoSansThai.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#191919] text-white font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
