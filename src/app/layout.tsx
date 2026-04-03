import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReadmeGen — Beautiful README Generator",
  description: "Generate beautiful, professional README.md files for your GitHub projects in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
