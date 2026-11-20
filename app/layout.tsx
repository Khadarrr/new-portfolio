import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khadar Hashi — Creative Developer",
  description:
    "An interactive 3D portfolio featuring selected web, AI, and creative development projects.",
  keywords: ["Creative developer", "3D portfolio", "Next.js", "Three.js", "Khadar Hashi"],
  authors: [{ name: "Khadar Hashi" }],
  openGraph: {
    title: "Khadar Hashi — Creative Developer",
    description: "Selected work presented as a walkable digital gallery.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#171713",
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