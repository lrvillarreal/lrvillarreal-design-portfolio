import type { Metadata, Viewport } from "next";
import "./portfolio.css";
import Footer from './components/footer';

export const metadata: Metadata = {
  title: "Luis Villarreal — Portfolio",
  description:
    "Engineering experience. Creative thinking. Intelligent applications. The portfolio of Luis Villarreal.",
  icons: {
    icon: [
      {url: '/favicon.ico?v=3', type: 'image/x-icon', sizes: '16x16 32x32 48x48'},
      {url: '/favicon-tab-32-v3.png', type: 'image/png', sizes: '32x32'},
      {url: '/favicon-tab-16-v3.png', type: 'image/png', sizes: '16x16'},
    ],
    shortcut: '/favicon.ico?v=3',
  },
};
export const viewport: Viewport = { themeColor: "#15181E" };
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}<Footer /></body>
    </html>
  );
}
