import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import NavigationIsland from "./components/NavigationIsland";
import CookieBanner from "./components/CookieBanner";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tash Group",
  description:
    "İnşaat, spa ve kayak merkezi projelerinde yatırım odaklı çözümler.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={poppins.variable}>
      <body>
        <SmoothScroll />
        <NavigationIsland />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
