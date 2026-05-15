import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evoxy — Design que converte",
  description:
    "Interfaces estratégicas para negócios visuais. Clean, leve e focado em conversão.",
  openGraph: {
    title: "Evoxy — Design que converte",
    description:
      "Interfaces estratégicas para negócios visuais. Clean, leve e focado em conversão.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
