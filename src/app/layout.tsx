import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { toLocale } from "@/i18n";
import "./globals.css";

export const metadata: Metadata = { title: "Chronicle" };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = toLocale((await cookies()).get("locale")?.value);

  return (
    <html lang={locale}>
      <body>
        <nav className="flex flex-wrap gap-5 border-b-4 border-accent bg-black px-6 py-3 font-display text-xl">
          <a href="/" className="text-accent">CHRONICLE</a>
          <a href="/painel">Painel</a>
          <a href="/chat" className="text-accent">Chat</a>
          <span className="text-muted">Gachiakuta:</span>
          <a href="/personagens">Personagens</a>
          <a href="/enciclopedia">Enciclopédia</a>
          <a href="/regras">Regras</a>
          <a href="/mundo">Mundo</a>
          <a href="/mestre">Mestre</a>
          <a href="/mestre/ia" className="text-accent">Chronicle AI</a>
          <span className="text-muted">Bleach:</span>
          <a href="/bleach/personagens">Personagens</a>
        </nav>
        {children}
      </body>
    </html>
  );
}
