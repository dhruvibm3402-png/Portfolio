import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticlesBackground from "@/components/ParticlesBackground";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dhruvi Bhensdadia | AI & Data Science Engineer",
  description: "Portfolio of Dhruvi Bhensdadia, Artificial Intelligence and Data Science Engineer.",
  keywords: "AI Engineer, Machine Learning, Computer Vision, Full Stack, Data Science, Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} min-h-screen selection:bg-purple-500/30`}>
        <CustomCursor />
        <ParticlesBackground />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
