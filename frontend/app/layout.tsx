import type { Metadata } from "next";
import { Geist } from "next/font/google";
import ChatAssistant from "../components/ChatAssistant";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import JsonLd from "../components/JsonLd";
import ScrollReveal from "../components/ScrollReveal";
import { createMetadata } from "./seo";
import { siteSchema } from "./structured-data";
import "./globals.css";
import "./editorial.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  ...createMetadata(),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>
        <JsonLd data={siteSchema} />
        <ScrollReveal />
        {children}
        <FloatingWhatsApp />
        <ChatAssistant />
      </body>
    </html>
  );
}
