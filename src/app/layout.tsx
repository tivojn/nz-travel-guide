import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "新西兰自驾攻略 | Auckland → Queenstown 5天",
  description: "从奥克兰到皇后镇，1400公里的新西兰终极自驾之旅",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
