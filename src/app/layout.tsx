import type { Metadata } from "next";
import { Protest_Strike } from "next/font/google"
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.css'
import { Bootstrap } from "@/context/Bootstrap";

const font = Protest_Strike({ subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Home - Meowtos",
  description: "Just a cat with few dollars on aptos $MEOW",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${font.className}`}>
        {children}
        <Bootstrap />
      </body>
    </html>
  );
}
