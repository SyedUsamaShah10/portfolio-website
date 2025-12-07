import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Toaster as Sonner } from "../components/ui/sonner";
import { Toaster } from "../components/ui/toaster";
import { QueryProvider } from "../components/query-provider";
import { TooltipProvider } from "../components/ui/tooltip";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Syed Usama Shah | Full Stack Developer",
  description: "Certified Full Stack Web & Mobile Developer specializing in React, Next.js, MERN stack, and React Native. Building scalable, high-performance applications.",
  keywords: ["Full Stack Developer", "React Developer", "Next.js", "React Native", "MERN Stack", "Web Development", "Mobile App Development"],
  authors: [{ name: "Syed Usama Shah" }],
  openGraph: {
    title: "Syed Usama Shah | Full Stack Developer",
    description: "Certified Full Stack Web & Mobile Developer specializing in React, Next.js, MERN stack, and React Native.",
    type: "website",
    images: [
      {
        url: "https://lovable.dev/opengraph-image-p98pqg.png",
        width: 1200,
        height: 630,
        alt: "Syed Usama Shah Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Usama Shah | Full Stack Developer",
    description: "Certified Full Stack Web & Mobile Developer specializing in React, Next.js, and React Native.",
    images: ["https://lovable.dev/opengraph-image-p98pqg.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased`}>
        <QueryProvider>
          <TooltipProvider>
            {children}
            <Toaster />
            <Sonner />
          </TooltipProvider>
        </QueryProvider>
      </body>
    </html>
  );
}