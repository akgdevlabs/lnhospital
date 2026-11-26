import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// Yahan ../components/ hata kar sirf ./ kar diya hai
import Navbar from "./Navbar"; 
import Footer from "./Footer"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LN Hospital - Multi-Speciality Hospital",
  description: "Quality healthcare services with experienced doctors and modern facilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}