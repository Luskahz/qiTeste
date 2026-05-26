import type { ReactNode } from "react";
import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Bateria Cognitiva Simples | Registro de Métricas",
  description:
    "Aplicação experimental em Next.js para registro de respostas, tempos e métricas cognitivas por questão."
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
