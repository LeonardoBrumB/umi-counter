import type { Metadata, Viewport } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import Motion from "@/components/Motion";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Shippori_Mincho({ subsets: ["latin"], weight: "700", variable: "--font-display" });
const text = Zen_Kaku_Gothic_New({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-text" });

const title = "Umi Counter | Conveyor belt sushi";
const description = "A concept sushi bar website: take plates from the belt and build your own board.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };
export const viewport: Viewport = { themeColor: "#1b100e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <Motion />
        {children}
      </body>
    </html>
  );
}
