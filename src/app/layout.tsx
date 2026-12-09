import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Castro Notebooks — tecnologia para sua rotina",
  description:
    "Encontre seu próximo notebook. Confira os modelos disponíveis e fale com a gente pelo WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
