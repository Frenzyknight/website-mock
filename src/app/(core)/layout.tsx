import type { Metadata } from "next";
import "../globals.css";
import { Sora } from "next/font/google";
import Footer from "@/components/ui/footer";
import Header from "@/components/ui/Header";

const SoraFont = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: 'swap',
})


export const metadata: Metadata = {
  title: "RoshAi",
  description: "Physical AI soulutions for the future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div
        className={`${SoraFont.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </div>
      
    </div>
  );
}
