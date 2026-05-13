import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sin Oficina · Calculadora freelance vs asalariado",
  description:
    "Calcula cuánto tienes que facturar como autónomo en España para ganar lo mismo neto que con tu salario de empleado.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
