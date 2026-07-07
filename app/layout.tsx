import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "System A - Waybill Service",
  description: "Minimal upstream system for V3 exception-waybill approval integration.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
