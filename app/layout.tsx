import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Gallery — Interactive Portfolio",
  description: "A walkable 3D museum of my work.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}