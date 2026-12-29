import type { Metadata } from "next";
import { Inter, Noto_Sans_Telugu } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/layout/app-providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-telugu",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vidya Mitra — Voice-First AI Education Platform",
  description:
    "Every student deserves to be understood. An intelligent bilingual (Telugu & English) educational companion that identifies learning gaps and connects families with schools.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSansTelugu.variable}`}>
      <body className="min-h-screen bg-[#F5F7FB] text-[#14213D] antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
