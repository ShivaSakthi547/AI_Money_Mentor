import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import FloatingChatbot from "@/components/FloatingChatbot";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Money Mentor",
  description: "Your personalized, AI-powered financial advisor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ fontFamily: "var(--font-inter), sans-serif" }}>
        <AnimatedBackground />
        <Navbar />
        <main style={{ position: "relative", zIndex: 1, minHeight: "calc(100vh - 80px)", paddingTop: "80px", maxWidth: "1200px", margin: "0 auto", padding: "100px 20px 40px" }}>
          {children}
        </main>
        <FloatingChatbot />
      </body>
    </html>
  );
}
