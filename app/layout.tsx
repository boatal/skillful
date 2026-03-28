import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EdgeIQ — Your accuracy is your edge.",
  description:
    "EdgeIQ is a skill-based prediction contest platform. Compete on price accuracy and win real prizes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
