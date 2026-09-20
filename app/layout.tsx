import type { Metadata } from "next";
import { Geist, Geist_Mono, Gloria_Hallelujah, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionProvider } from "@/components/motion/provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sketch = Gloria_Hallelujah({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-sketch-family",
});

const geometric = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-geometric-family",
});

export const metadata: Metadata = {
  title: "AtlasX",
  description: "Your Vision, Engineered",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sketch.variable} ${geometric.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-foreground">
        <MotionProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
