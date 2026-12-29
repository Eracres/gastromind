import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "GastroMind | Tu asistente de cocina con IA", template: "%s | GastroMind" },
  description: "Dile a GastroMind qué tienes en la nevera y te propone recetas con guía paso a paso y temporizadores.",
  keywords: ["recetas", "cocina", "IA", "ingredientes", "nevera", "GastroMind"],
  openGraph: { title: "GastroMind", description: "Misión nevera: de tus ingredientes a 3 recetas paso a paso.", type: "website", locale: "es_ES" },
  twitter: { card: "summary", title: "GastroMind", description: "Misión nevera: de tus ingredientes a 3 recetas paso a paso." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
          <span className="text-xl font-black">🧠 GastroMind</span>
          <a href="#mision" className="rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950">Misión nevera</a>
        </header>
        <main>{children}</main>
        <footer className="border-t border-stone-800 py-8 text-center text-sm text-stone-500">GastroMind · Proyecto de portfolio de Sergio Cáceres</footer>
      </body>
    </html>
  );
}
