import type { Metadata } from "next";
import { Inter, Bodoni_Moda } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DALUXE | Premium Luxury Skincare",
  description: "Experience the perfect blend of Ayurvedic tradition and scientific innovation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${bodoni.variable} antialiased bg-background text-foreground w-full mx-auto overflow-x-hidden relative`}
      >
        {children}
      </body>
    </html>
  );
}
