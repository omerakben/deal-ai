import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Deal AI",
  description: "AI-assisted lead engagement workspace for small independent dealerships."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
