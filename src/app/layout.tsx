import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lakshay Verma | Full Stack Developer & Shopify Specialist",
  description:
    "Full Stack Developer specializing in React.js, Next.js, TypeScript, Node.js, and custom Shopify development. Building performant, modern digital experiences and scalable web applications.",
  keywords: [
    "Lakshay Verma",
    "Full Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Shopify Developer",
    "Liquid Templating",
    "TypeScript",
    "Frontend Engineer",
  ],
  authors: [{ name: "Lakshay Verma" }],
  creator: "Lakshay Verma",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Lakshay Verma | Full Stack Developer",
    description:
      "Full Stack Developer building digital experiences through thoughtful engineering. Specializing in React, Next.js & Shopify.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen overflow-x-hidden bg-[#090B09] text-[#F1F2EC] antialiased selection:bg-[#637545] selection:text-[#F1F2EC]">
        <Navbar />
        <main className="relative w-full">{children}</main>
      </body>
    </html>
  );
}
