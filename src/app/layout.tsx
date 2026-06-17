import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nubecca — Medical Care for Every Home",
  description: "Premium home medical devices for families worldwide. Trusted by importers across Asia, Europe, and the Americas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
