import type { Metadata, Viewport } from "next";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Luis Villarreal — Portfolio",
  description:
    "Engineering experience. Creative thinking. Intelligent applications. The portfolio of Luis Villarreal.",
  icons: { icon: "/lv.svg" },
};
export const viewport: Viewport = { themeColor: "#15181E" };
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
