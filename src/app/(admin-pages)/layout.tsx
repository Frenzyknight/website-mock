import type { Metadata } from "next";
import "./custom-theme.css"; // Corrected path
import { Sora } from "next/font/google";
import { Toaster } from "@/components/ui/sonner"

const SoraFont = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: 'swap',
})

export const metadata: Metadata = {
  title: "RoshAi",
  description: "Autonomy at scale for everyone.",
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
        {children}
        <Toaster />
      </div>
      
    </div>
  );
}
