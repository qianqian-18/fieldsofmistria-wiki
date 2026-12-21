import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://fieldsofmistria.blog"),
  title: "Fields of Mistria Wiki — Guides, Farming, Romance",
  description:
    "Plan your first farm, meet villagers and find guides to relationships, gameplay and the 1.0 release of Fields of Mistria.",
  keywords:
    "Fields of Mistria, Wiki, farming guide, romance, NPC Studio, Steam RPG",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
