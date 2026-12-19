import "./globals.css";
import Image from "next/image";
import { assets } from "../assets/assets";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "Nour Safta | Software Engineer",
  description:
    "Explore Nour Safta's portfolio, software engineering projects, technical experience, and creative work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <body className="antialiased leading-8 overflow-x-clip bg-white dark:bg-[#0e0f1b] text-black dark:text-gray-100 relative">
        <div className="fixed inset-0 -z-10">
          <Image
            src={assets.background}
            alt="Background"
            fill
            style={{ objectFit: "cover" }}
            quality={100}
            className="opacity-20"
          />
        </div>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
