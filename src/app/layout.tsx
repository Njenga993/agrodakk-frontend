import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import NotificationBar from "@/components/layout/NotificationBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartSlideOver from "@/components/cart/CartSlideOver";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  title: "Agrodakk Foods Ltd | Premium Dried Vegetables & Chillies from Kenya",
  description:
    "Agrodakk Foods Ltd is a Kenyan agribusiness supplying premium dried vegetables and chillies, including Managu, Saga, Kunde, Terere, whole chillies, chilli flakes and chilli powder, to local and international markets.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <CartProvider>
          <NotificationBar />
          <Navbar />
          {children}
          <Footer />
          <CartSlideOver />
        </CartProvider>
      </body>
    </html>
  );
}