import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { DM_Sans, Fraunces } from "next/font/google";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nour Safta — Software Engineer & Creative Builder",
  description:
    "Nour Safta is a software engineer in Tunisia exploring thoughtful interfaces, cybersecurity, and AI. Browse selected work, case studies, and interactive demos.",
  openGraph: {
    title: "Nour Safta — Software Engineer & Creative Builder",
    description:
      "Explore Nour Safta’s selected projects, case studies, and interactive portfolio.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f1e9" },
    { media: "(prefers-color-scheme: dark)", color: "#211d25" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`bg-paper text-ink ${dmSans.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-svh bg-paper font-sans leading-relaxed text-ink antialiased">
        <Script src="/theme-preference.js" strategy="beforeInteractive" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
