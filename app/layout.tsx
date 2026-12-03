import type { Metadata, Viewport } from "next";
import "./globals.css";
import { RegistrarSw } from "@/components/registrar-sw";

export const metadata: Metadata = {
  title: "Caderneta da Cláudia",
  description: "Controle financeiro da família da Cláudia",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Finanças",
  },
};

export const viewport: Viewport = {
  themeColor: "#6D4C41",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <RegistrarSw />
      </body>
    </html>
  );
}
