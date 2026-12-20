import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/data/content";
import "./globals.css";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: `${site.brand} MMA | ${site.facility}`,
    template: `%s | ${site.brand}`,
  },
  description:
    "Underground Kings MMA at Newtown Performance Institute — elite coaching led by Eddie Alvarez. Adult & youth MMA, BJJ, boxing, Muay Thai, and Sambo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <div className="site-shell">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
