
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "VEYRO | Your Vision. Our Edits. Global Reach.",
  description:
    "Premium video editing for creators, coaches, personal brands, and businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        {/* Navbar on every page */}
        <Navbar />

        {/* Current page content */}
        {children}

        {/* Footer on every page */}
        <Footer />

        {/* Floating WhatsApp button */}
        <WhatsAppButton />

      </body>
    </html>
  );
}
