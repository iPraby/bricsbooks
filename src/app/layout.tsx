import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bricsbooks.com — BRICS+ Super-App | Social, Trade, AI News, Courses, ID & Wallet",
  description:
    "Unified BRICS+ digital ecosystem combining Social Networking, B2B/B2C Commerce, AI Fact-Checked News, Courses, BricsID, Multi-Currency Wallet, Investors Hub & Live Rooms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");var m=document.querySelector('meta[name="color-scheme"]');if(s==="dark"||s==="light"){m.content=s;document.documentElement.dataset.theme=s;document.documentElement.style.colorScheme=s;}else if(s==="system"){var d=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";m.content="light dark";document.documentElement.dataset.theme=d;document.documentElement.style.colorScheme="light dark";}else{m.content="light";document.documentElement.dataset.theme="light";document.documentElement.style.colorScheme="light";}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
