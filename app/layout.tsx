import type { Metadata } from "next";
import { Quicksand, Roboto } from "next/font/google";
import "../styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Preloader from "@/components/Preloader";
import ScrollToTop from "@/components/ScrollToTop";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "SitoCSM - Salud Mental",
  description: "Sitio de investigación, tratamiento, orientación y consulta para la salud mental a lo largo de la vida",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${quicksand.variable} ${roboto.variable} antialiased`}>
        <Preloader />
        <div className="wrapper">
          <Header />
          {children}
          <Footer />
          <WhatsAppButton />
          <ScrollToTop />
        </div>
      </body>
    </html>
  );
}

