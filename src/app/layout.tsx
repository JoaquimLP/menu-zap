import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MenuZap — Cardápio Digital QR Code & WhatsApp",
  description: "Transforme seu cardápio em uma experiência digital rápida e interativa. QR Code na mesa, pedido direto no WhatsApp.",
  keywords: ["cardápio digital", "qr code", "whatsapp", "restaurante", "mvp saas"],
};

/**
 * RootLayout component representing the base HTML template of the application.
 * @param {Object} props React component properties.
 * @param {React.ReactNode} props.children Layout content.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-sans text-slate-900 bg-slate-50 selection:bg-brand-orange-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}

