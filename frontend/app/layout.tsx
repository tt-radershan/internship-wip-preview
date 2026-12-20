import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WIP import preview · TexTune",
  description: "Preview a dyehouse WIP workbook before importing it into TexTune.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
